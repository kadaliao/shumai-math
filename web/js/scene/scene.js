// 三维神经图谱：神经元（知识点）、轴突（依赖）、电信号（训练后的突触活动）、生长动画、树/脑两种形态。
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { computeLayouts, TREE_CENTER } from './layout.js';
import { BRANCH_COLORS } from '../core/theme.js';

const SEG = 18; // 每条轴突的分段数
const SIGNALS = 900; // 同时存在的电信号上限
const STATUS_CODE = { dormant: 0, ready: 1, learning: 2, mastered: 3 };

const CURVE_GLSL = /* glsl */ `
  vec3 bezier(vec3 a, vec3 b, vec3 rnd, float t) {
    vec3 d = b - a;
    float len = max(length(d), 1e-4);
    vec3 side = cross(d / len, rnd);
    vec3 c = (a + b) * 0.5 + side * len * 0.22;
    float s = 1.0 - t;
    return s * s * a + 2.0 * s * t * c + t * t * b;
  }
`;

const NODE_VERT = /* glsl */ `
  attribute vec3 aPosA; attribute vec3 aPosB; attribute vec3 aColor;
  attribute float aSize; attribute float aBirth; attribute float aSeed; attribute vec4 aState;
  uniform float uTime, uMorph, uGrowth, uScale, uFar, uDpr;
  varying vec3 vColor; varying vec4 vState; varying float vFlash; varying float vDepth; varying float vSeed;
  void main() {
    vec3 p = mix(aPosA, aPosB, uMorph);
    p += 0.22 * vec3(sin(uTime * 0.55 + aSeed * 40.0), cos(uTime * 0.47 + aSeed * 23.0), sin(uTime * 0.61 + aSeed * 57.0));
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float born = smoothstep(aBirth - 0.004, aBirth + 0.02, uGrowth);
    float pop = 1.0 + 1.4 * exp(-pow((uGrowth - aBirth - 0.02) * 60.0, 2.0)) * step(uGrowth, 1.0);
    vFlash = exp(-max(uTime - aState.w, 0.0) * 2.2) * step(aState.w, uTime);
    float lit = aState.x;
    float grow = 0.62 + 0.5 * lit + 0.55 * vFlash + (aState.z > 0.5 ? 0.3 : 0.0);
    float ps = aSize * grow * pop * born * uScale / max(-mv.z, 1.0) * 4.6;
    gl_PointSize = min(ps, 110.0) * uDpr;
    gl_Position = projectionMatrix * mv;
    vColor = aColor; vState = aState; vSeed = aSeed;
    // 镜头贴近时光点占的像素多，按面积压低亮度，免得辉光糊成一片
    vDepth = clamp(1.4 - (-mv.z) / uFar, 0.28, 1.0) * clamp(34.0 / max(ps, 1.0), 0.28, 1.0);
  }
`;

const NODE_FRAG = /* glsl */ `
  uniform float uTime, uCalm;
  varying vec3 vColor; varying vec4 vState; varying float vFlash; varying float vDepth; varying float vSeed;
  void main() {
    vec2 uv = gl_PointCoord * 2.0 - 1.0;
    float r = length(uv);
    if (r > 1.0) discard;
    float lit = vState.x;
    float status = vState.y;
    float hl = vState.z;
    float core = smoothstep(0.30, 0.05, r);
    float body = smoothstep(0.34, 0.24, r);
    float ring = smoothstep(0.07, 0.0, abs(r - 0.30));
    float halo = pow(1.0 - r, 3.0);
    float b;
    if (status > 2.5) {
      // 已点亮：亮核 + 光晕，随记忆保持率明暗
      b = core * (0.75 + 0.65 * lit) + halo * (0.10 + 0.22 * lit) * uCalm + ring * 0.25;
    } else if (status > 1.5) {
      // 学习中：细胞体按掌握度填充
      b = body * (0.18 + 0.9 * lit) + ring * 0.75 + halo * 0.18 * lit;
    } else if (status > 0.5) {
      // 可以学了：膜在缓慢搏动
      float beat = 0.5 + 0.5 * sin(uTime * 2.2 + vSeed * 30.0);
      b = ring * (0.75 + 0.6 * beat) + body * 0.16 + halo * (0.10 + 0.16 * beat);
    } else {
      // 尚未触及：只有一圈暗淡的膜
      b = ring * 0.5 + body * 0.11 + halo * 0.06;
    }
    b += vFlash * (core * 2.0 + halo * 0.9) * mix(0.45, 1.0, uCalm);
    if (hl > 0.5) b = b * 1.2 + ring * 0.4 + halo * 0.12;
    if (hl < -0.5) b *= 0.34;
    vec3 col = mix(vColor, vec3(1.0), clamp(core * (0.2 + 0.3 * lit) * step(1.5, status) + vFlash * 0.5, 0.0, 0.8));
    gl_FragColor = vec4(col * b * vDepth, 1.0);
  }
`;

const EDGE_VERT = /* glsl */ `
  attribute float aT; attribute float aSide;
  attribute vec3 aA0; attribute vec3 aB0; attribute vec3 aA1; attribute vec3 aB1; attribute vec3 aRand;
  attribute vec3 aC0; attribute vec3 aC1; attribute vec2 aGrow; attribute vec3 aState;
  uniform float uMorph, uScale, uFar; uniform vec2 uRes;
  varying float vT; varying float vSide; varying vec3 vC0; varying vec3 vC1; varying vec2 vGrow; varying vec3 vState; varying float vDepth;
  ${CURVE_GLSL}
  void main() {
    vec3 a = mix(aA0, aA1, uMorph);
    vec3 b = mix(aB0, aB1, uMorph);
    vec3 p = bezier(a, b, aRand, aT);
    vec3 q = bezier(a, b, aRand, aT + 0.03);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vec4 cp = projectionMatrix * mv;
    vec4 cq = projectionMatrix * modelViewMatrix * vec4(q, 1.0);
    vec2 d = (cq.xy / cq.w - cp.xy / cp.w) * uRes;
    vec2 dir = d / max(length(d), 1e-5);
    vec2 nrm = vec2(-dir.y, dir.x);
    float dist = max(-mv.z, 1.0);
    float w = (0.20 + 0.16 * aState.x + 0.26 * max(aState.y, 0.0)) * mix(1.0, 0.6, aT);
    float px = clamp(w * uScale / dist, 1.0, 5.5);
    cp.xy += nrm * aSide * px / uRes * 2.0 * cp.w;
    gl_Position = cp;
    vT = aT; vSide = aSide; vC0 = aC0; vC1 = aC1; vGrow = aGrow; vState = aState;
    vDepth = clamp(1.4 - dist / uFar, 0.28, 1.0) * clamp(2.4 / px, 0.42, 1.0);
  }
`;

const EDGE_FRAG = /* glsl */ `
  uniform float uTime, uGrowth, uCalm;
  varying float vT; varying float vSide; varying vec3 vC0; varying vec3 vC1; varying vec2 vGrow; varying vec3 vState; varying float vDepth;
  void main() {
    float front = clamp((uGrowth - vGrow.x) / vGrow.y, 0.0, 1.0);
    if (vT > front) discard;
    float prof = pow(1.0 - abs(vSide), 1.5);
    vec3 col = mix(vC0, vC1, vT);
    float s = vState.x;
    float hl = vState.y;
    float base = 0.15 + 0.16 * s * uCalm;
    // 生长锥：正在延伸的末端发亮
    float tip = front < 1.0 ? exp(-pow((front - vT) * 20.0, 2.0)) * 1.8 : 0.0;
    // 动作电位：只在训练出来的突触上传导，强度越高发放越频繁
    float live = smoothstep(0.03, 0.25, s);
    float cyc = uTime * (0.20 + 0.45 * s) + vState.z;
    float ph = fract(cyc);
    float fires = step(0.5 - 0.35 * s, fract(sin(floor(cyc) * 12.9898 + vState.z * 78.233) * 43758.5453));
    float head = exp(-pow((vT - ph) * 15.0, 2.0));
    float tail = exp(-max(ph - vT, 0.0) * 7.0) * step(vT, ph) * 0.35;
    float pulse = (head * 1.5 + tail * 0.8 * uCalm) * fires * live * mix(0.4, 1.0, uCalm);
    // 高亮路径：持续的引导光
    float guide = hl > 0.5 ? 0.22 + 0.85 * exp(-pow((vT - fract(uTime * 0.55 + vState.z)) * 8.0, 2.0)) : 0.0;
    float dim = hl < -0.5 ? 0.3 : 1.0;
    vec3 c = col * (base + guide) + mix(col, vec3(1.0), 0.45) * (pulse + tip);
    gl_FragColor = vec4(c * prof * dim * vDepth, 1.0);
  }
`;

const SIGNAL_VERT = /* glsl */ `
  attribute vec3 aA0; attribute vec3 aB0; attribute vec3 aA1; attribute vec3 aB1; attribute vec3 aRand;
  attribute vec3 aColor; attribute vec3 aTime; // 出发时刻、历时、大小
  uniform float uTime, uMorph, uScale, uDpr;
  varying vec3 vColor; varying float vLife;
  ${CURVE_GLSL}
  void main() {
    float t = (uTime - aTime.x) / max(aTime.y, 1e-3);
    if (t < 0.0 || t > 1.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); gl_PointSize = 0.0; return; }
    float e = t * t * (3.0 - 2.0 * t);
    vec3 p = bezier(mix(aA0, aA1, uMorph), mix(aB0, aB1, uMorph), aRand, e);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float ps = aTime.z * uScale / max(-mv.z, 1.0) * (0.7 + 0.6 * sin(t * 3.14159));
    gl_PointSize = min(ps, 60.0) * uDpr;
    gl_Position = projectionMatrix * mv;
    vColor = aColor; vLife = sin(t * 3.14159) * clamp(24.0 / max(ps, 1.0), 0.3, 1.0);
  }
`;

const SIGNAL_FRAG = /* glsl */ `
  varying vec3 vColor; varying float vLife;
  void main() {
    float r = length(gl_PointCoord * 2.0 - 1.0);
    if (r > 1.0) discard;
    float g = pow(1.0 - r, 2.2);
    gl_FragColor = vec4(mix(vColor, vec3(1.0), 0.55 * g) * g * (0.6 + 1.6 * vLife), 1.0);
  }
`;

const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function createScene({ canvas, labelRoot, graph, store, onPick, onPickDomain, onHover, reducedMotion = false }) {
  const N = graph.nodes.length;
  const layouts = computeLayouts(graph);
  const linear = Object.fromEntries(Object.entries(BRANCH_COLORS).map(([k, v]) => [k, new THREE.Color(v)]));

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#04050d');
  const camera = new THREE.PerspectiveCamera(40, 1, 1, 1200);
  const HOME_DIR = new THREE.Vector3(96, 26, 206);
  const HOME = { pos: new THREE.Vector3(), target: new THREE.Vector3(...TREE_CENTER) };
  // 竖屏时把镜头拉远，保证整棵树都在画面里
  let homeScale = 1;
  const fitHome = (aspect) => {
    homeScale = Math.min(2.2, Math.max(1, 0.92 / aspect));
    HOME.pos.copy(HOME.target).addScaledVector(HOME_DIR, homeScale);
  };
  fitHome(1.6);
  camera.position.copy(HOME.pos);
  const controls = new OrbitControls(camera, canvas);
  controls.target.copy(HOME.target);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.minDistance = 14;
  controls.maxDistance = 560;
  controls.rotateSpeed = 0.6;
  controls.zoomSpeed = 0.8;
  controls.autoRotateSpeed = 0.35;

  const uniforms = {
    uTime: { value: 0 },
    uMorph: { value: 0 },
    uGrowth: { value: reducedMotion ? 1.2 : 0 },
    uScale: { value: 1 },
    uFar: { value: 330 },
    uDpr: { value: renderer.getPixelRatio() / 2 }, // 点的大小按 2 倍屏调的，其他像素比折算过去
    uCalm: { value: 1 }, // 点亮的多了就收敛光晕，见 refresh()
    uRes: { value: new THREE.Vector2(1, 1) },
  };
  const additive = { blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, transparent: true };

  // ———— 神经元 ————
  const birth = new Float32Array(N);
  const nodeState = new Float32Array(N * 4);
  const nodeGeo = new THREE.BufferGeometry();
  {
    const col = new Float32Array(N * 3);
    const size = new Float32Array(N);
    const seed = new Float32Array(N);
    for (const n of graph.nodes) {
      const c = linear[n.branch];
      col.set([c.r, c.g, c.b], n.i * 3);
      size[n.i] = 1.0 + 0.42 * Math.log2(1 + n.next.length);
      seed[n.i] = (Math.sin(n.i * 127.1) * 43758.5453) % 1;
      birth[n.i] = ((n.stage.i + (n.localDepth + 0.3) / (n.stage.maxLocalDepth + 1.3)) / graph.stages.length) * 0.94 + 0.02;
      nodeState[n.i * 4 + 3] = -100;
    }
    nodeGeo.setAttribute('position', new THREE.BufferAttribute(layouts.tree, 3));
    nodeGeo.setAttribute('aPosA', new THREE.BufferAttribute(layouts.tree, 3));
    nodeGeo.setAttribute('aPosB', new THREE.BufferAttribute(layouts.brain, 3));
    nodeGeo.setAttribute('aColor', new THREE.BufferAttribute(col, 3));
    nodeGeo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
    nodeGeo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
    nodeGeo.setAttribute('aBirth', new THREE.BufferAttribute(birth, 1));
    nodeGeo.setAttribute('aState', new THREE.BufferAttribute(nodeState, 4).setUsage(THREE.DynamicDrawUsage));
  }
  const nodePoints = new THREE.Points(nodeGeo, new THREE.ShaderMaterial({ uniforms, vertexShader: NODE_VERT, fragmentShader: NODE_FRAG, ...additive }));
  nodePoints.frustumCulled = false;

  // ———— 轴突 ————
  const E = graph.edges.length;
  const VPE = (SEG + 1) * 2;
  const edgeState = new Float32Array(E * VPE * 3);
  const edgeRand = new Float32Array(E * 3);
  const edgeGeo = new THREE.BufferGeometry();
  {
    const total = E * VPE;
    const aT = new Float32Array(total);
    const aSide = new Float32Array(total);
    const aA0 = new Float32Array(total * 3);
    const aB0 = new Float32Array(total * 3);
    const aA1 = new Float32Array(total * 3);
    const aB1 = new Float32Array(total * 3);
    const aRand = new Float32Array(total * 3);
    const aC0 = new Float32Array(total * 3);
    const aC1 = new Float32Array(total * 3);
    const aGrow = new Float32Array(total * 2);
    const index = new Uint32Array(E * SEG * 6);
    let seedv = 1;
    const rnd = () => {
      seedv = (seedv * 16807) % 2147483647;
      return seedv / 2147483647 - 0.5;
    };
    for (const e of graph.edges) {
      const rv = new THREE.Vector3(rnd(), rnd(), rnd()).normalize();
      edgeRand.set([rv.x, rv.y, rv.z], e.i * 3);
      const phase = Math.abs(rnd()) * 20;
      const c0 = linear[e.from.branch];
      const c1 = linear[e.to.branch];
      const b0 = birth[e.from.i];
      const dur = Math.max(0.035, birth[e.to.i] - b0);
      for (let k = 0; k <= SEG; k++) {
        for (let s = 0; s < 2; s++) {
          const v = e.i * VPE + k * 2 + s;
          aT[v] = k / SEG;
          aSide[v] = s ? 1 : -1;
          for (let c = 0; c < 3; c++) {
            aA0[v * 3 + c] = layouts.tree[e.from.i * 3 + c];
            aB0[v * 3 + c] = layouts.tree[e.to.i * 3 + c];
            aA1[v * 3 + c] = layouts.brain[e.from.i * 3 + c];
            aB1[v * 3 + c] = layouts.brain[e.to.i * 3 + c];
          }
          aRand.set([rv.x, rv.y, rv.z], v * 3);
          aC0.set([c0.r, c0.g, c0.b], v * 3);
          aC1.set([c1.r, c1.g, c1.b], v * 3);
          aGrow.set([b0, dur], v * 2);
          edgeState[v * 3 + 2] = phase;
        }
      }
      for (let k = 0; k < SEG; k++) {
        const a = e.i * VPE + k * 2;
        index.set([a, a + 1, a + 2, a + 1, a + 3, a + 2], (e.i * SEG + k) * 6);
      }
    }
    edgeGeo.setAttribute('position', new THREE.BufferAttribute(aA0, 3));
    edgeGeo.setAttribute('aT', new THREE.BufferAttribute(aT, 1));
    edgeGeo.setAttribute('aSide', new THREE.BufferAttribute(aSide, 1));
    edgeGeo.setAttribute('aA0', new THREE.BufferAttribute(aA0, 3));
    edgeGeo.setAttribute('aB0', new THREE.BufferAttribute(aB0, 3));
    edgeGeo.setAttribute('aA1', new THREE.BufferAttribute(aA1, 3));
    edgeGeo.setAttribute('aB1', new THREE.BufferAttribute(aB1, 3));
    edgeGeo.setAttribute('aRand', new THREE.BufferAttribute(aRand, 3));
    edgeGeo.setAttribute('aC0', new THREE.BufferAttribute(aC0, 3));
    edgeGeo.setAttribute('aC1', new THREE.BufferAttribute(aC1, 3));
    edgeGeo.setAttribute('aGrow', new THREE.BufferAttribute(aGrow, 2));
    edgeGeo.setAttribute('aState', new THREE.BufferAttribute(edgeState, 3).setUsage(THREE.DynamicDrawUsage));
    edgeGeo.setIndex(new THREE.BufferAttribute(index, 1));
  }
  const edgeMesh = new THREE.Mesh(
    edgeGeo,
    new THREE.ShaderMaterial({ uniforms, vertexShader: EDGE_VERT, fragmentShader: EDGE_FRAG, side: THREE.DoubleSide, ...additive }),
  );
  edgeMesh.frustumCulled = false;

  // ———— 电信号 ————
  const sig = {
    a0: new Float32Array(SIGNALS * 3),
    b0: new Float32Array(SIGNALS * 3),
    a1: new Float32Array(SIGNALS * 3),
    b1: new Float32Array(SIGNALS * 3),
    rand: new Float32Array(SIGNALS * 3),
    color: new Float32Array(SIGNALS * 3),
    time: new Float32Array(SIGNALS * 3).fill(-100),
    next: 0,
  };
  const sigGeo = new THREE.BufferGeometry();
  sigGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(SIGNALS * 3), 3));
  for (const [name, arr] of [['aA0', sig.a0], ['aB0', sig.b0], ['aA1', sig.a1], ['aB1', sig.b1], ['aRand', sig.rand], ['aColor', sig.color], ['aTime', sig.time]]) {
    sigGeo.setAttribute(name, new THREE.BufferAttribute(arr, 3).setUsage(THREE.DynamicDrawUsage));
  }
  const sigPoints = new THREE.Points(sigGeo, new THREE.ShaderMaterial({ uniforms, vertexShader: SIGNAL_VERT, fragmentShader: SIGNAL_FRAG, ...additive }));
  sigPoints.frustumCulled = false;

  // ———— 背景微粒：给旋转时一点纵深感 ————
  const dustGeo = new THREE.BufferGeometry();
  {
    const M = 900;
    const p = new Float32Array(M * 3);
    let s = 7;
    const r = () => {
      s = (s * 16807) % 2147483647;
      return s / 2147483647;
    };
    for (let i = 0; i < M; i++) {
      const rad = 105 + r() * 260;
      const th = r() * Math.PI * 2;
      p.set([Math.cos(th) * rad, -60 + r() * 260, Math.sin(th) * rad], i * 3);
    }
    dustGeo.setAttribute('position', new THREE.BufferAttribute(p, 3));
  }
  const dust = new THREE.Points(
    dustGeo,
    new THREE.ShaderMaterial({
      uniforms,
      vertexShader: 'uniform float uScale, uDpr; void main() { vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = max(1.0, clamp(0.6 * uScale / max(-mv.z, 1.0), 1.0, 3.0) * uDpr); gl_Position = projectionMatrix * mv; }',
      fragmentShader: 'void main() { float r = length(gl_PointCoord * 2.0 - 1.0); if (r > 1.0) discard; gl_FragColor = vec4(vec3(0.30, 0.37, 0.62) * 0.4 * (1.0 - r), 1.0); }',
      ...additive,
    }),
  );
  dust.frustumCulled = false;

  scene.add(dust, edgeMesh, nodePoints, sigPoints);

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.8, 0.7, 0.16);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  // 收尾：暗角 + 抖动，消除辉光在 8 位输出上的色带
  const finish = new ShaderPass({
    uniforms: { tDiffuse: { value: null }, uSeed: { value: 0 } },
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: /* glsl */ `
      uniform sampler2D tDiffuse; uniform float uSeed; varying vec2 vUv;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main() {
        vec4 c = texture2D(tDiffuse, vUv);
        vec2 q = (vUv - 0.5) * vec2(1.0, 0.86);
        c.rgb *= mix(0.62, 1.0, smoothstep(0.86, 0.22, length(q)));
        c.rgb += (hash(gl_FragCoord.xy + uSeed) + hash(gl_FragCoord.yx * 1.31 + uSeed) - 1.0) / 255.0 * 1.5;
        gl_FragColor = vec4(c.rgb, 1.0);
      }`,
  });
  composer.addPass(finish);

  // ———— 状态同步 ————
  let focusNodes = null; // Set<node> 或 null
  let focusEdges = null;
  let hoverNode = null;
  let selected = null;

  function refresh() {
    let lit = 0;
    for (const n of graph.nodes) {
      const k = n.i * 4;
      nodeState[k] = store.effective(n.id);
      lit += store.isMastered(n.id) ? 1 : 0;
      nodeState[k + 1] = STATUS_CODE[store.status(n.id)];
      let hl = 0;
      if (focusNodes) hl = focusNodes.has(n) ? 1 : -1;
      if (n === hoverNode || n === selected) hl = 1;
      nodeState[k + 2] = hl;
    }
    nodeGeo.attributes.aState.needsUpdate = true;
    // 点亮得越多，单个光点越要收敛，否则几百个光晕叠加成一片白，标签也看不清
    const share = lit / N;
    uniforms.uCalm.value = 1 / (1 + 4 * share);
    bloom.strength = 0.8 / (1 + 2.6 * share);
    bloom.threshold = 0.16 + 0.22 * share;
    for (const e of graph.edges) {
      const s = store.edgeStrength(e);
      let hl = 0;
      if (focusEdges) hl = focusEdges.has(e) ? 1 : -1;
      if (hoverNode && (e.from === hoverNode || e.to === hoverNode)) hl = 1;
      const base = e.i * VPE * 3;
      for (let v = 0; v < VPE; v++) {
        edgeState[base + v * 3] = s;
        edgeState[base + v * 3 + 1] = hl;
      }
    }
    edgeGeo.attributes.aState.needsUpdate = true;
  }

  // ———— 位置（CPU 侧，用于拾取、标签、镜头） ————
  const pos = new Float32Array(N * 3);
  const screen = new Float32Array(N * 3); // x, y（像素）, 到相机的距离；不可见时 z<0
  let morphShown = -1;
  function updatePositions() {
    const m = uniforms.uMorph.value;
    if (m === morphShown) return;
    morphShown = m;
    for (let i = 0; i < N * 3; i++) pos[i] = layouts.tree[i] + (layouts.brain[i] - layouts.tree[i]) * m;
  }
  const nodePos = (n, out = new THREE.Vector3()) => out.set(pos[n.i * 3], pos[n.i * 3 + 1], pos[n.i * 3 + 2]);

  // ———— 动画调度 ————
  const tweens = new Set();
  function tween(duration, step, done) {
    const t = { start: performance.now(), duration: duration * 1000, step, done };
    tweens.add(t);
    return () => tweens.delete(t);
  }
  const queue = []; // 定时触发的信号事件
  const schedule = (delay, fn) => queue.push({ at: uniforms.uTime.value + delay, fn });

  function spawnSignal(e, { delay = 0, duration = 0.6, size = 2.2, reverse = false, color } = {}) {
    const i = sig.next;
    sig.next = (sig.next + 1) % SIGNALS;
    const A = reverse ? e.to.i : e.from.i;
    const B = reverse ? e.from.i : e.to.i;
    for (let c = 0; c < 3; c++) {
      sig.a0[i * 3 + c] = layouts.tree[A * 3 + c];
      sig.b0[i * 3 + c] = layouts.tree[B * 3 + c];
      sig.a1[i * 3 + c] = layouts.brain[A * 3 + c];
      sig.b1[i * 3 + c] = layouts.brain[B * 3 + c];
      // 反向传播时把弯曲方向取反，保证沿同一条曲线走
      sig.rand[i * 3 + c] = edgeRand[e.i * 3 + c] * (reverse ? -1 : 1);
    }
    const col = color || linear[e.to.branch];
    sig.color.set([col.r, col.g, col.b], i * 3);
    sig.time.set([uniforms.uTime.value + delay, duration, size], i * 3);
    for (const k of ['aA0', 'aB0', 'aA1', 'aB1', 'aRand', 'aColor', 'aTime']) sigGeo.attributes[k].needsUpdate = true;
  }

  function flashNode(n, delay = 0) {
    nodeState[n.i * 4 + 3] = uniforms.uTime.value + delay;
    nodeGeo.attributes.aState.needsUpdate = true;
  }

  /** 一次放电：信号从前置汇入该神经元，再沿已形成的突触向后扩散。 */
  function fire(n, { power = 1 } = {}) {
    for (const e of n.inEdges) spawnSignal(e, { duration: 0.55, size: 2.0 + power });
    flashNode(n, n.inEdges.length ? 0.5 : 0);
    const seen = new Set([n]);
    let frontier = [n];
    let delay = n.inEdges.length ? 0.55 : 0.05;
    for (let hop = 0; hop < 3 && frontier.length; hop++) {
      const next = [];
      for (const src of frontier) {
        for (const e of src.outEdges) {
          const strong = store.edgeActive(e);
          if (hop > 0 && !strong) continue;
          spawnSignal(e, { delay, duration: 0.6, size: (strong ? 2.6 : 1.5) * (1 - hop * 0.22) + power * 0.4 });
          if (strong && !seen.has(e.to)) {
            seen.add(e.to);
            next.push(e.to);
            const target = e.to;
            const d = delay + 0.6;
            schedule(d, () => flashNode(target));
          }
        }
      }
      frontier = next;
      delay += 0.6;
    }
  }

  /** 新突触形成：两端之间来回几道电弧。 */
  function formSynapse(e) {
    const white = new THREE.Color(1, 1, 1);
    for (let k = 0; k < 5; k++) {
      spawnSignal(e, { delay: k * 0.12, duration: 0.38, size: 3.4, reverse: k % 2 === 1, color: k % 2 ? white : undefined });
    }
    flashNode(e.from, 0.1);
    flashNode(e.to, 0.45);
  }

  // ———— 镜头 ————
  let cancelFly = null;
  function flyTo(target, distance, duration = 1.3) {
    cancelFly?.();
    const fromT = controls.target.clone();
    const fromP = camera.position.clone();
    const dir = fromP.clone().sub(fromT).normalize();
    const toP = target.clone().add(dir.multiplyScalar(distance));
    if (reducedMotion) duration = 0.01;
    cancelFly = tween(duration, (t) => {
      const e = easeInOut(t);
      controls.target.lerpVectors(fromT, target, e);
      camera.position.lerpVectors(fromP, toP, e);
    });
  }
  const flyToNode = (n) => {
    updatePositions();
    const d = camera.position.distanceTo(controls.target);
    flyTo(nodePos(n), Math.min(Math.max(d * 0.55, 34), 62));
  };
  function flyToDomain(d) {
    updatePositions();
    const c = new THREE.Vector3();
    for (const n of d.nodes) c.add(nodePos(n));
    c.multiplyScalar(1 / d.nodes.length);
    let r = 0;
    for (const n of d.nodes) r = Math.max(r, nodePos(n).distanceTo(c));
    flyTo(c, Math.max(46, r * 3.4));
  }
  function flyToStage(stage) {
    if (uniforms.uMorph.value > 0.5) return resetView();
    const b = layouts.bands[stage.id];
    flyTo(new THREE.Vector3(0, (b.y0 + b.y1) / 2, 0), 60 + b.r1 * 2.6);
  }
  function resetView() {
    cancelFly?.();
    const fromT = controls.target.clone();
    const fromP = camera.position.clone();
    cancelFly = tween(reducedMotion ? 0.01 : 1.4, (t) => {
      const e = easeInOut(t);
      controls.target.lerpVectors(fromT, HOME.target, e);
      camera.position.lerpVectors(fromP, HOME.pos, e);
    });
  }

  // 右侧面板打开时，把画面中心向左让出位置
  let inset = 0;
  let insetGoal = 0;
  const setInset = (px) => {
    insetGoal = px;
  };

  // ———— 形态与生长 ————
  let mode = 'tree';
  let cancelMorph = null;
  function setMode(next) {
    if (next === mode) return;
    mode = next;
    cancelMorph?.();
    const from = uniforms.uMorph.value;
    const to = next === 'brain' ? 1 : 0;
    cancelMorph = tween(reducedMotion ? 0.01 : 2.4, (t) => {
      uniforms.uMorph.value = from + (to - from) * easeInOut(t);
    });
    resetView();
  }

  let cancelGrowth = null;
  const growthListeners = new Set();
  function setGrowth(v) {
    cancelGrowth?.();
    uniforms.uGrowth.value = v;
    for (const fn of growthListeners) fn(v, false);
  }
  function playGrowth(duration = 9, from = 0) {
    cancelGrowth?.();
    if (reducedMotion) return setGrowth(1.2);
    // 完整生长时镜头从树根贴近处起步，随着生长前沿边上升边拉远、缓缓环绕
    let cine = from === 0 && duration >= 6 && !selected;
    const stopCine = () => (cine = false);
    controls.addEventListener('start', stopCine);
    cancelFly?.();
    const cineDir = new THREE.Vector3();
    const up = new THREE.Vector3(0, 1, 0);
    cancelGrowth = tween(
      duration,
      (t) => {
        uniforms.uGrowth.value = from + (1.06 - from) * t;
        if (cine && !selected) {
          const e = easeInOut(Math.min(1, t * 1.04));
          controls.target.set(0, 9 + (HOME.target.y - 9) * e, 0);
          cineDir.copy(HOME_DIR).multiplyScalar(homeScale * (0.3 + 0.7 * e)).applyAxisAngle(up, (1 - e) * -1.15);
          cineDir.y *= 0.55 + 0.45 * e;
          camera.position.copy(controls.target).add(cineDir);
        }
        for (const fn of growthListeners) fn(uniforms.uGrowth.value, true);
      },
      () => {
        controls.removeEventListener('start', stopCine);
        uniforms.uGrowth.value = 1.2;
        for (const fn of growthListeners) fn(1.2, false);
      },
    );
  }

  // ———— 标签 ————
  const labelPool = [];
  const getLabel = (i) => {
    while (labelPool.length <= i) {
      const el = document.createElement('div');
      el.className = 'node-label';
      labelRoot.appendChild(el);
      labelPool.push({ el, text: '', cls: '' });
    }
    return labelPool[i];
  };
  const domainCenter = graph.domains.map(() => new THREE.Vector3());
  const tmp = new THREE.Vector3();
  let size = { w: 1, h: 1 };

  function project(v) {
    tmp.copy(v).project(camera);
    return { x: (tmp.x * 0.5 + 0.5) * size.w, y: (-tmp.y * 0.5 + 0.5) * size.h, ok: tmp.z > -1 && tmp.z < 1 };
  }

  function updateLabels() {
    const growth = uniforms.uGrowth.value;
    const cands = [];
    const add = (n, pri, cls) => {
      const z = screen[n.i * 3 + 2];
      if (z <= 0 || birth[n.i] > growth) return;
      cands.push({ x: screen[n.i * 3], y: screen[n.i * 3 + 1], text: n.title, pri, cls, key: n.id });
    };
    const special = new Set();
    if (hoverNode) {
      add(hoverNode, 100, 'is-hover');
      special.add(hoverNode);
    }
    if (selected && !special.has(selected)) {
      add(selected, 90, 'is-selected');
      special.add(selected);
    }
    const anchor = hoverNode || selected;
    if (anchor) {
      for (const p of anchor.pre) if (!special.has(p)) (add(p, 70, 'is-pre'), special.add(p));
      for (const p of anchor.next) if (!special.has(p)) (add(p, 60, 'is-next'), special.add(p));
    }
    const camDist = camera.position.distanceTo(controls.target);
    // 拉近时显示附近的知识点名
    if (camDist < 135) {
      const near = [];
      for (const n of graph.nodes) {
        if (special.has(n)) continue;
        const z = screen[n.i * 3 + 2];
        if (z > 0 && z < 95) near.push(n);
      }
      near.sort((a, b) => screen[a.i * 3 + 2] - screen[b.i * 3 + 2]);
      for (const n of near.slice(0, 46)) add(n, 40 - screen[n.i * 3 + 2] * 0.3, focusNodes && !focusNodes.has(n) ? 'is-dim' : '');
    }
    // 拉远时显示专题名
    if (camDist > 70) {
      for (const d of graph.domains) {
        const c = domainCenter[d.i];
        c.set(0, 0, 0);
        let born = 0;
        for (const n of d.nodes) {
          c.x += pos[n.i * 3];
          c.y += pos[n.i * 3 + 1];
          c.z += pos[n.i * 3 + 2];
          if (birth[n.i] <= growth) born++;
        }
        if (born < d.nodes.length / 2) continue;
        c.multiplyScalar(1 / d.nodes.length);
        const p = project(c);
        if (!p.ok) continue;
        cands.push({ x: p.x, y: p.y, text: d.name, pri: 20 - c.distanceTo(camera.position) * 0.02, cls: `is-domain b-${d.branch}`, key: d.id, domain: d.id });
      }
    }
    cands.sort((a, b) => b.pri - a.pri);
    const placed = [];
    let used = 0;
    for (const c of cands) {
      const w = c.text.length * 13 + 16;
      const h = 20;
      const x0 = c.x - w / 2;
      const y0 = c.y - 26;
      if (x0 < 4 || x0 + w > size.w - 4 || y0 < 50 || y0 + h > size.h - 8) continue;
      if (c.pri < 80 && placed.some((r) => x0 < r.x + r.w && x0 + w > r.x && y0 < r.y + r.h && y0 + h > r.y)) continue;
      placed.push({ x: x0, y: y0, w, h });
      const L = getLabel(used++);
      if (L.text !== c.text) L.el.textContent = L.text = c.text;
      const cls = 'node-label ' + c.cls;
      if (L.cls !== cls) L.el.className = L.cls = cls;
      if ((L.domain || '') !== (c.domain || '')) L.el.dataset.domain = L.domain = c.domain || '';
      L.el.style.transform = `translate(${c.x.toFixed(1)}px, ${(c.y - 16).toFixed(1)}px) translate(-50%, -100%)`;
      L.el.style.display = '';
      if (used > 90) break;
    }
    for (let i = used; i < labelPool.length; i++) labelPool[i].el.style.display = 'none';
  }

  // ———— 拾取 ————
  function pickAt(x, y) {
    let best = null;
    let bestScore = Infinity;
    const growth = uniforms.uGrowth.value;
    for (const n of graph.nodes) {
      const z = screen[n.i * 3 + 2];
      if (z <= 0 || birth[n.i] > growth) continue;
      const dx = screen[n.i * 3] - x;
      const dy = screen[n.i * 3 + 1] - y;
      const r = Math.max(11, (uniforms.uScale.value / z) * 1.6);
      const d2 = dx * dx + dy * dy;
      if (d2 > r * r) continue;
      const score = d2 + z * 0.6;
      if (score < bestScore) {
        bestScore = score;
        best = n;
      }
    }
    return best;
  }
  let down = null;
  let lastInteraction = performance.now();
  const local = (ev) => {
    const r = canvas.getBoundingClientRect();
    return { x: ev.clientX - r.left, y: ev.clientY - r.top };
  };
  canvas.addEventListener('pointerdown', (ev) => {
    down = { ...local(ev), t: performance.now() };
    lastInteraction = performance.now();
    cancelFly?.();
  });
  canvas.addEventListener('pointerup', (ev) => {
    if (!down) return;
    const p = local(ev);
    if (Math.hypot(p.x - down.x, p.y - down.y) < 6 && performance.now() - down.t < 600) onPick?.(pickAt(p.x, p.y));
    down = null;
  });
  canvas.addEventListener('pointermove', (ev) => {
    if (ev.buttons) return;
    const p = local(ev);
    const n = pickAt(p.x, p.y);
    if (n !== hoverNode) {
      hoverNode = n;
      canvas.style.cursor = n ? 'pointer' : '';
      refresh();
      onHover?.(n);
    }
  });
  canvas.addEventListener('pointerleave', () => {
    if (hoverNode) {
      hoverNode = null;
      refresh();
      onHover?.(null);
    }
  });
  canvas.addEventListener('wheel', () => (lastInteraction = performance.now()), { passive: true });

  labelRoot.addEventListener('click', (ev) => {
    const id = ev.target.dataset?.domain;
    if (id) onPickDomain?.(graph.domainById.get(id));
  });

  // ———— 尺寸与主循环 ————
  function resize() {
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    size = { w, h };
    renderer.setSize(w, h, false);
    composer.setSize(w, h);
    camera.aspect = w / h;
    const atHome = camera.position.distanceTo(HOME.pos) < 1;
    fitHome(w / h);
    uniforms.uFar.value = 330 * homeScale;
    if (atHome) camera.position.copy(HOME.pos);
    uniforms.uRes.value.set(w, h);
    uniforms.uScale.value = h / (2 * Math.tan((camera.fov * Math.PI) / 360));
    applyInset();
  }
  function applyInset() {
    if (Math.abs(inset) < 0.5) camera.clearViewOffset();
    else camera.setViewOffset(size.w, size.h, inset / 2, 0, size.w, size.h);
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize);

  const v3 = new THREE.Vector3();
  const clock = new THREE.Clock();
  // 画面跟不上时逐级降低渲染分辨率（只降不升，避免来回跳）
  let pixelRatio = renderer.getPixelRatio();
  let slowSum = 0;
  let slowCount = 0;
  function adaptQuality(dt) {
    if (document.hidden || pace > 1 || dt >= 0.1 || pixelRatio <= 1) return;
    slowSum += dt;
    if (++slowCount < 90) return;
    if (slowSum / slowCount > 0.024) {
      pixelRatio = Math.max(1, pixelRatio - 0.25);
      renderer.setPixelRatio(pixelRatio);
      composer.setPixelRatio(pixelRatio);
      uniforms.uDpr.value = pixelRatio / 2;
      resize();
    }
    slowSum = 0;
    slowCount = 0;
  }

  let running = true;
  let pace = 1; // 每几次刷新画一帧；放视频时放慢，被视频完全盖住时停下
  let skip = 0;
  let frame = 0;
  function tick() {
    if (!running) return;
    requestAnimationFrame(tick);
    if (skip++ % pace) return;
    const dt = Math.min(clock.getDelta(), 0.1);
    adaptQuality(dt);
    uniforms.uTime.value += dt;
    const now = performance.now();
    for (const t of [...tweens]) {
      const k = Math.min(1, (now - t.start) / t.duration);
      t.step(k);
      if (k >= 1) {
        tweens.delete(t);
        t.done?.();
      }
    }
    while (queue.length && queue[0].at <= uniforms.uTime.value) queue.shift().fn();
    queue.sort((a, b) => a.at - b.at);
    if (Math.abs(insetGoal - inset) > 0.5) {
      inset += (insetGoal - inset) * Math.min(1, dt * 7);
      applyInset();
    }
    controls.autoRotate = !reducedMotion && !selected && !focusNodes && now - lastInteraction > 12000;
    controls.update();
    dust.rotation.y += dt * 0.004;
    updatePositions();
    camera.updateMatrixWorld();
    for (let i = 0; i < N; i++) {
      v3.set(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]);
      const dist = v3.distanceTo(camera.position);
      v3.project(camera);
      screen[i * 3] = (v3.x * 0.5 + 0.5) * size.w;
      screen[i * 3 + 1] = (-v3.y * 0.5 + 0.5) * size.h;
      screen[i * 3 + 2] = v3.z > -1 && v3.z < 1 ? dist : -1;
    }
    if (frame++ % 2 === 0) updateLabels();
    finish.uniforms.uSeed.value = (frame % 64) * 17.0;
    composer.render();
  }

  resize();
  refresh();
  updatePositions();
  tick();

  /** 0 停下，1 全速，n 每 n 次刷新画一帧 */
  function setPace(n) {
    const wake = !running && n > 0;
    running = n > 0;
    pace = n || 1;
    slowSum = slowCount = 0;
    if (wake) {
      clock.getDelta();
      tick();
    }
  }

  /** 调试用：同步渲染 n 帧，返回每帧平均毫秒数（含 GPU）。 */
  function benchmark(n = 20) {
    const gl = renderer.getContext();
    const t0 = performance.now();
    for (let i = 0; i < n; i++) {
      uniforms.uTime.value += 0.016;
      updateLabels();
      composer.render();
      gl.finish();
    }
    return (performance.now() - t0) / n;
  }

  return {
    benchmark,
    setPace,
    get paused() {
      return !running;
    },
    refresh,
    fire,
    formSynapse,
    flyToNode,
    flyToStage,
    flyToDomain,
    resetView,
    setInset,
    setMode,
    get mode() {
      return mode;
    },
    playGrowth,
    setGrowth,
    get growth() {
      return uniforms.uGrowth.value;
    },
    onGrowth(fn) {
      growthListeners.add(fn);
    },
    /** 某个学段开始生长的时刻（0–1），给时间轴用 */
    stageStart: (stage) => (stage.i / graph.stages.length) * 0.94 + 0.02,
    select(n) {
      selected = n;
      refresh();
    },
    /** 聚焦一组知识点及其之间的连线，其余变暗；传 null 取消 */
    focus(nodes, edges) {
      focusNodes = nodes ? new Set(nodes) : null;
      focusEdges = nodes ? new Set(edges || graph.edges.filter((e) => focusNodes.has(e.from) && focusNodes.has(e.to))) : null;
      refresh();
    },
    resize,
    dispose() {
      running = false;
      renderer.dispose();
    },
  };
}
