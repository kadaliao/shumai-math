// 知识点面板：讲解、例题、训练（题库）、路径。
import { h, rich } from './widgets.js';
import { checkFill, fillHint } from '../core/answer.js';
import { STATUS_TEXT } from '../core/theme.js';
import { nodeVideoInfo } from '../video/info.js';

/** 行内公式只能在关系符处换行；单独一段就比面板宽的，改成可以左右滑动。 */
function fitMath(root) {
  const wide = [];
  for (const k of root.querySelectorAll('.katex')) {
    if (k.parentElement.classList.contains('katex-display')) continue;
    const box = k.closest('p, li, td, h2, h3, h4, .option, .stem') || root;
    const max = box.clientWidth;
    if (max && [...k.querySelectorAll('.katex-html > *')].some((b) => b.offsetWidth > max)) wide.push(k);
  }
  for (const k of wide) k.classList.add('is-wide');
}

const TYPE_NAME = { choice: '单选题', multi: '多选题', tf: '判断题', fill: '填空题', open: '解答题' };

function shuffled(n) {
  const a = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function createPanel({ root, graph, store, loadContent, actions }) {
  let node = null;
  let content = null;
  let tab = 'lesson';
  let quiz = null; // { order, at, sess: Map<qIndex, {...}>, optionOrder: Map }
  let headEl = null;
  let tabsEl = null;
  let bodyEl = null;
  let loadToken = 0;
  let domain = null;
  let film = null; // { box, player } 当前知识点的视频，切换标签时保留

  const chip = (n) =>
    h('button', { type: 'button', class: `chip is-${store.status(n.id)}`, style: `--c: var(--${n.branch})`, title: STATUS_TEXT[store.status(n.id)], onclick: () => actions.navigate(n) }, n.title);

  function renderHead() {
    const m = store.mastery(node.id);
    const st = store.status(node.id);
    const manual = store.isManual(node.id);
    const due = store.isDue(node.id);
    const statusText = due ? '该复习了' : manual ? '已标记为会了' : STATUS_TEXT[st];
    const head = h(
      'div',
      { class: 'panel-head' },
      h('button', { type: 'button', class: 'panel-close', 'aria-label': '关闭', onclick: () => actions.close() }, '×'),
      h('p', { class: 'crumb' }, `${node.stage.name} / `, h('button', { type: 'button', title: '查看这个专题的全部知识点', onclick: () => actions.domain(node.domain) }, node.domain.name)),
      h('h1', {}, node.title),
      node.summary ? rich(node.summary, { cls: 'summary' }) : h('p', { class: 'summary' }, node.hint),
      h(
        'div',
        { class: 'meter' },
        h('div', { class: 'meter-bar', role: 'progressbar', 'aria-valuenow': Math.round(m * 100), 'aria-valuemin': 0, 'aria-valuemax': 100 }, h('i', { style: `width:${m * 100}%` })),
        h('span', { class: 'meter-text' }, statusText),
        h(
          'button',
          {
            type: 'button',
            class: 'btn-quiet',
            onclick: () => store.setManual([node.id], !manual),
            hidden: !manual && st === 'mastered',
          },
          manual ? '取消标记' : '我已经会了',
        ),
      ),
      h(
        'dl',
        { class: 'links' },
        h('dt', {}, '先学'),
        h('dd', {}, node.pre.length ? node.pre.map(chip) : h('span', { class: 'none' }, '没有前置，可以直接开始')),
        h('dt', {}, '通向'),
        h('dd', {}, node.next.length ? node.next.map(chip) : h('span', { class: 'none' }, node.stage.id === 'f' ? '已经到了图谱的最前沿' : '图谱里没有直接建立在它上面的知识点')),
      ),
    );
    if (headEl) headEl.replaceWith(head);
    else root.append(head);
    headEl = head;
  }

  function renderTabs() {
    const pathLen = graph.pathTo(node, store.isMastered).length;
    const defs = [
      ['lesson', '讲解'],
      ['examples', '例题', content?.examples.length],
      ['quiz', '训练', content?.questions.length],
      ['path', '路径', pathLen > 1 ? pathLen : null],
    ];
    const el = h(
      'div',
      { class: 'tabs', role: 'tablist' },
      defs.map(([id, name, n]) =>
        h('button', { type: 'button', role: 'tab', 'aria-selected': String(tab === id), onclick: () => setTab(id) }, name, n ? h('span', { class: 'n' }, n) : null),
      ),
    );
    if (tabsEl) tabsEl.replaceWith(el);
    else root.append(el);
    tabsEl = el;
  }

  function setTab(id) {
    tab = id;
    if (id !== 'lesson') film?.player?.pause();
    renderTabs();
    renderBody();
    bodyEl.scrollTop = 0;
  }

  function renderBody() {
    const body = h('div', { class: 'panel-body', role: 'tabpanel' });
    if (bodyEl) bodyEl.replaceWith(body);
    else root.append(body);
    bodyEl = body;
    setTimeout(() => fitMath(body)); // 不用 requestAnimationFrame：页面在后台时它不触发
    if (tab === 'path') return renderPath(body);
    if (!node.ready) {
      body.append(h('p', { class: 'placeholder' }, '这个知识点的讲解和题库还在编写中。'), h('p', { class: 'rich' }, `它将会讲：${node.hint || node.title}。`));
      return;
    }
    if (!content) {
      body.append(h('p', { class: 'placeholder' }, '正在加载…'));
      return;
    }
    if (tab === 'lesson') renderLesson(body);
    else if (tab === 'examples') renderExamples(body);
    else renderQuiz(body);
  }

  // ———— 视频 ————
  function dropFilm() {
    film?.player?.destroy();
    film = null;
  }

  function filmBox() {
    if (film) return film.box;
    const n = node;
    const box = h('div', { class: 'film' });
    const me = (film = { box, player: null });
    const after = n.next.find((x) => x.video && !store.isMastered(x.id));
    const load = async () => {
      const { createPlayer } = await import('../video/player.js');
      return createPlayer(box, {
        id: n.id,
        info: nodeVideoInfo(n),
        voice: n.video === 2,
        wideOnPlay: true,
        actions: [
          { label: '去做题，点亮它', primary: true, run: () => setTab('quiz') },
          ...(after ? [{ label: `接着看「${after.title}」`, run: () => actions.navigate(after) }] : []),
        ],
        onPlaying: (on, wide) => actions.pace(wide || (on && innerWidth <= 900) ? 0 : on ? 3 : 1),
      });
    };
    // 网络偶尔会丢一个文件：先自己再试两次，还不行才告诉用户
    const start = async (waits = [800, 2500]) => {
      box.replaceChildren(h('div', { class: 'film-wait' }));
      try {
        const p = await load();
        box.firstChild?.classList.contains('film-wait') && box.firstChild.remove();
        if (film === me) me.player = p;
        else p.destroy(); // 加载完之前已经换了知识点
      } catch (err) {
        if (film !== me) return;
        console.error(err);
        if (waits.length) {
          await new Promise((r) => setTimeout(r, waits[0]));
          if (film === me) await start(waits.slice(1));
        } else {
          box.replaceChildren(h('p', { class: 'placeholder' }, '视频没有加载出来，可能是网络不稳。可以先看下面的文字讲解。 ', h('button', { type: 'button', class: 'btn-quiet', onclick: () => start() }, '再试一次')));
        }
      }
    };
    start();
    return box;
  }

  function renderLesson(body) {
    if (node.video) body.append(filmBox());
    body.append(
      rich(content.intuition, { cls: 'intuition' }),
      h('div', { class: 'section-title' }, '讲解'),
      rich(content.lesson),
      h('div', { class: 'section-title' }, '易错点'),
      rich(content.pitfalls),
      h('div', { class: 'q-actions', style: 'margin-top:28px' }, h('button', { type: 'button', class: 'btn', onclick: () => setTab('examples') }, '看例题'), h('button', { type: 'button', class: 'btn-quiet', onclick: () => setTab('quiz') }, '直接去训练')),
    );
  }

  function renderExamples(body) {
    content.examples.forEach((ex) => {
      const sol = h('div', { class: 'solution', hidden: true }, rich(ex.a));
      const btn = h(
        'button',
        {
          type: 'button',
          class: 'btn-quiet',
          'aria-expanded': 'false',
          onclick: () => {
            sol.hidden = !sol.hidden;
            if (!sol.hidden) fitMath(sol);
            btn.textContent = sol.hidden ? '看解答' : '收起解答';
            btn.setAttribute('aria-expanded', String(!sol.hidden));
          },
        },
        '看解答',
      );
      body.append(h('article', { class: 'example' }, h('h3', {}, rich(ex.title, { inline: true, cls: 't' })), rich(ex.q), h('div', { class: 'reveal' }, btn), sol));
    });
    body.append(h('div', { class: 'q-actions', style: 'margin-top:20px' }, h('button', { type: 'button', class: 'btn', onclick: () => setTab('quiz') }, '开始训练')));
  }

  // ———— 训练 ————
  function initQuiz() {
    const qs = content.questions;
    const order = qs.map((_, i) => i).sort((a, b) => qs[a].difficulty - qs[b].difficulty || a - b);
    const firstOpen = order.findIndex((i) => store.questionState(node.id, i) !== 1);
    quiz = { order, at: firstOpen === -1 ? 0 : firstOpen, sess: new Map(), optionOrder: new Map(), showDone: firstOpen === -1 };
  }

  function nextOpen() {
    const { order, at } = quiz;
    for (let k = 1; k <= order.length; k++) {
      const j = (at + k) % order.length;
      if (store.questionState(node.id, order[j]) !== 1) return j;
    }
    return -1;
  }

  function renderQuiz(body) {
    if (!quiz) initQuiz();
    const qs = content.questions;
    const pills = h(
      'div',
      { class: 'quiz-progress', 'aria-label': '题目列表' },
      quiz.order.map((qi, k) => {
        const s = store.questionState(node.id, qi);
        return h(
          'button',
          {
            type: 'button',
            class: s === 1 ? 'is-ok' : s === 0 ? 'is-bad' : '',
            'aria-current': String(!quiz.showDone && k === quiz.at),
            'aria-label': `第 ${k + 1} 题${s === 1 ? '，已答对' : s === 0 ? '，上次答错' : ''}`,
            onclick: () => {
              quiz.at = k;
              quiz.showDone = false;
              renderBody();
            },
          },
          k + 1,
        );
      }),
    );
    body.append(pills);

    if (quiz.showDone) {
      const mastered = store.isMastered(node.id);
      const nexts = node.next.filter((n) => !store.isMastered(n.id));
      body.append(
        h(
          'div',
          { class: 'done-card' },
          h('h3', {}, mastered ? `「${node.title}」已点亮` : '这一轮做完了'),
          h('p', {}, mastered ? (nexts.length ? '它和前置知识之间的突触已经接通。沿着它继续往上长：' : '它和前置知识之间的突触已经接通。') : '还有题目没答对，回头再练一遍就能点亮。'),
          nexts.length && mastered ? h('div', { class: 'chips' }, nexts.map(chip)) : null,
        ),
      );
      return;
    }

    const qi = quiz.order[quiz.at];
    const q = qs[qi];
    const sess = quiz.sess.get(qi);
    const box = h('div', { class: 'question' });
    body.append(box);
    box.append(
      h(
        'div',
        { class: 'q-meta' },
        h('span', {}, TYPE_NAME[q.type]),
        h('span', { class: 'diff', title: `难度 ${q.difficulty} / 5`, 'aria-label': `难度 ${q.difficulty}，满分 5` }, [1, 2, 3, 4, 5].map((d) => h('i', { class: d <= q.difficulty ? 'on' : '' }))),
        h('span', {}, `第 ${quiz.at + 1} / ${qs.length} 题`),
      ),
      rich(q.stem, { cls: 'q-stem' }),
    );

    const finish = (correct, extra = {}) => {
      quiz.sess.set(qi, { correct, ...extra });
      store.answer(node.id, qi, correct);
      renderBody();
    };

    const afterAnswer = () => {
      if (!sess) return;
      if (q.type !== 'open') {
        box.append(
          h(
            'div',
            { class: `verdict ${sess.correct ? 'ok' : 'bad'}` },
            sess.correct ? '答对了' : '没答对',
            !sess.correct && q.type === 'fill' && fillHint(sess.picked, q.answer, { stem: q.stem }) ? h('span', {}, fillHint(sess.picked, q.answer, { stem: q.stem })) : null,
            !sess.correct && q.type === 'fill' ? h('span', {}, `正确答案：${q.answer[0]}`) : null,
            !sess.correct && q.type === 'tf' ? h('span', {}, `这个命题是${q.answer ? '对' : '错'}的`) : null,
          ),
        );
      }
      box.append(h('div', { class: 'explain' }, h('div', { class: 'explain-title' }, q.type === 'open' ? '参考解答' : '解析'), rich(q.explain)));
      const actionsRow = h('div', { class: 'q-actions' });
      if (q.type === 'open' && sess.correct == null) {
        actionsRow.append(
          h('button', { type: 'button', class: 'btn', onclick: () => finish(true, { revealed: true }) }, '我做对了'),
          h('button', { type: 'button', class: 'btn-quiet', onclick: () => finish(false, { revealed: true }) }, '还没做出来'),
        );
      } else {
        const j = nextOpen();
        actionsRow.append(
          h(
            'button',
            {
              type: 'button',
              class: 'btn',
              onclick: () => {
                if (j === -1) quiz.showDone = true;
                else quiz.at = j;
                quiz.sess.delete(qi);
                renderBody();
                bodyEl.scrollTop = 0;
              },
            },
            j === -1 ? '完成' : '下一题',
          ),
        );
        if (!sess.correct) {
          actionsRow.append(
            h(
              'button',
              {
                type: 'button',
                class: 'btn-quiet',
                onclick: () => {
                  quiz.sess.delete(qi);
                  quiz.optionOrder.delete(qi);
                  renderBody();
                },
              },
              '再做一次',
            ),
          );
        }
      }
      box.append(actionsRow);
    };

    if (q.type === 'choice' || q.type === 'multi') {
      if (!quiz.optionOrder.has(qi)) quiz.optionOrder.set(qi, q.keepOrder ? q.options.map((_, k) => k) : shuffled(q.options.length));
      const order = quiz.optionOrder.get(qi);
      const correctSet = new Set(q.type === 'choice' ? [q.answer] : q.answer);
      const picked = new Set(sess?.picked || []);
      const list = h('div', { class: 'options', role: q.type === 'choice' ? 'radiogroup' : 'group' });
      const submit = h('button', { type: 'button', class: 'btn', disabled: true }, '提交');
      const buttons = order.map((oi) => {
        const b = h(
          'button',
          { type: 'button', class: `option ${q.type}`, role: q.type === 'choice' ? 'radio' : 'checkbox', 'aria-checked': String(picked.has(oi)), disabled: !!sess },
          h('span', { class: 'mark' }),
          rich(q.options[oi]),
        );
        if (sess) {
          if (correctSet.has(oi)) b.classList.add('is-right');
          else if (picked.has(oi)) b.classList.add('is-wrong');
        } else {
          b.addEventListener('click', () => {
            if (q.type === 'choice') {
              picked.clear();
              picked.add(oi);
            } else if (picked.has(oi)) picked.delete(oi);
            else picked.add(oi);
            buttons.forEach((x, k) => x.setAttribute('aria-checked', String(picked.has(order[k]))));
            submit.disabled = picked.size === 0;
          });
        }
        return b;
      });
      list.append(...buttons);
      box.append(list);
      if (!sess) {
        submit.addEventListener('click', () => {
          const ok = picked.size === correctSet.size && [...picked].every((x) => correctSet.has(x));
          finish(ok, { picked: [...picked] });
        });
        box.append(h('div', { class: 'q-actions' }, submit, q.type === 'multi' ? h('span', { class: 'meter-text' }, '多选题，选出所有正确的') : null));
      }
    } else if (q.type === 'tf') {
      const mk = (val, text) => {
        const b = h('button', { type: 'button', class: 'option', disabled: !!sess, 'aria-checked': String(sess?.picked === val) }, text);
        if (sess) {
          if (q.answer === val) b.classList.add('is-right');
          else if (sess.picked === val) b.classList.add('is-wrong');
        } else b.addEventListener('click', () => finish(val === q.answer, { picked: val }));
        return b;
      };
      box.append(h('div', { class: 'tf' }, mk(true, '对'), mk(false, '错')));
    } else if (q.type === 'fill') {
      const input = h('input', { type: 'text', inputmode: 'text', autocomplete: 'off', spellcheck: 'false', 'aria-label': '你的答案', disabled: !!sess, value: sess?.picked || '' });
      const go = () => {
        if (!input.value.trim()) return;
        finish(checkFill(input.value, q.answer, { stem: q.stem }), { picked: input.value });
      };
      input.addEventListener('keydown', (ev) => ev.key === 'Enter' && go());
      box.append(h('div', { class: 'fill' }, input, sess ? null : h('button', { type: 'button', class: 'btn', onclick: go }, '提交')));
      if (!sess) {
        box.append(h('p', { class: 'fill-hint' }, '分数写成 3/4，负号、小数直接输入'));
        requestAnimationFrame(() => input.focus({ preventScroll: true }));
      }
    } else if (q.type === 'open' && !sess) {
      box.append(
        h('p', { class: 'fill-hint', style: 'margin-top:0' }, '先在纸上自己做，做完再对照参考解答。'),
        h('div', { class: 'q-actions' }, h('button', { type: 'button', class: 'btn', onclick: () => (quiz.sess.set(qi, { correct: null }), renderBody()) }, '看参考解答')),
      );
    }
    afterAnswer();
  }

  function renderPath(body) {
    const path = graph.pathTo(node, store.isMastered);
    if (path.length === 0) {
      body.append(h('p', { class: 'rich' }, '这个知识点和它的全部前置都已经点亮了。'));
      return;
    }
    const before = path.length - (path[path.length - 1] === node ? 1 : 0);
    body.append(
      h('p', { class: 'rich' }, before ? `要学会「${node.title}」，还需要先点亮 ${before} 个知识点。按下面的顺序学，每一步的前置都已经具备：` : '它的前置都已点亮，现在就可以学。'),
      h(
        'ol',
        { class: 'path-list' },
        path.map((n) =>
          h('li', {}, h('button', { type: 'button', onclick: () => actions.navigate(n) }, h('span', { class: n === node ? 'is-target' : '' }, n.title), h('span', { class: 'where' }, `${n.stage.name} / ${n.domain.name}`))),
        ),
      ),
    );
  }

  async function open(n, { tab: wanted } = {}) {
    dropFilm();
    domain = null;
    node = n;
    content = null;
    quiz = null;
    tab = wanted || 'lesson';
    root.hidden = false;
    root.style.setProperty('--c', `var(--${n.branch})`);
    root.replaceChildren();
    headEl = tabsEl = bodyEl = null;
    // 重新触发入场动画
    root.style.animation = 'none';
    void root.offsetWidth;
    root.style.animation = '';
    renderHead();
    renderTabs();
    renderBody();
    if (!n.ready) return;
    const token = ++loadToken;
    try {
      const c = await loadContent(n.id);
      if (token !== loadToken) return;
      content = c;
    } catch {
      if (token !== loadToken) return;
      bodyEl.replaceChildren(h('p', { class: 'placeholder' }, '内容没有加载出来。请确认本地服务仍在运行，然后重新打开这个知识点。'));
      return;
    }
    renderTabs();
    renderBody();
  }

  // ———— 专题总览：这个专题的全部知识点，按学习顺序 ————
  function renderDomain() {
    const d = domain;
    const stage = graph.stageById.get(d.stage);
    const nodes = [...d.nodes].sort((a, b) => a.depth - b.depth || a.i - b.i);
    const done = nodes.filter((n) => store.isMastered(n.id)).length;
    const start = nodes.find((n) => store.status(n.id) === 'learning') || nodes.find((n) => store.status(n.id) === 'ready') || nodes.find((n) => !store.isMastered(n.id));
    const keep = bodyEl?.scrollTop || 0;
    root.replaceChildren(
      h(
        'div',
        { class: 'panel-head' },
        h('button', { type: 'button', class: 'panel-close', 'aria-label': '关闭', onclick: () => actions.close() }, '×'),
        h('p', { class: 'crumb' }, `${stage.name}专题`),
        h('h1', {}, d.name),
        h('p', { class: 'summary' }, d.desc),
        h(
          'div',
          { class: 'meter' },
          h('div', { class: 'meter-bar', role: 'progressbar', 'aria-valuenow': done, 'aria-valuemin': 0, 'aria-valuemax': nodes.length }, h('i', { style: `width:${(done / nodes.length) * 100}%` })),
          h('span', { class: 'meter-text' }, `已点亮 ${done} / ${nodes.length}`),
          start ? h('button', { type: 'button', class: 'btn-quiet', onclick: () => actions.navigate(start) }, done ? '接着学' : '从头开始') : null,
        ),
      ),
      (bodyEl = h(
        'div',
        { class: 'panel-body' },
        h(
          'ol',
          { class: 'syllabus' },
          nodes.map((n) =>
            h(
              'li',
              {},
              h(
                'button',
                { type: 'button', class: `is-${store.status(n.id)}`, title: STATUS_TEXT[store.status(n.id)], onclick: () => actions.navigate(n) },
                h('span', { class: 'dot' }),
                h('span', { class: 't' }, n.title),
                n.summary ? rich(n.summary, { inline: true, cls: 's' }) : h('span', { class: 's' }, n.hint),
              ),
            ),
          ),
        ),
      )),
    );
    headEl = tabsEl = null;
    bodyEl.scrollTop = keep;
  }

  function openDomain(d) {
    dropFilm();
    node = null;
    content = null;
    quiz = null;
    domain = d;
    loadToken++;
    root.hidden = false;
    root.style.setProperty('--c', `var(--${d.branch})`);
    bodyEl = null;
    root.style.animation = 'none';
    void root.offsetWidth;
    root.style.animation = '';
    renderDomain();
  }

  function close() {
    dropFilm();
    node = null;
    domain = null;
    root.hidden = true;
    root.replaceChildren();
    headEl = tabsEl = bodyEl = null;
  }

  store.on(() => {
    if (domain) return renderDomain();
    if (!node) return;
    renderHead();
    renderTabs();
    if (tab === 'path') renderBody();
  });

  return {
    open,
    openDomain,
    close,
    get node() {
      return node;
    },
    get width() {
      return root.hidden ? 0 : root.getBoundingClientRect().width;
    },
  };
}
