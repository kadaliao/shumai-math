"""把旁白变成适合朗读的文字：数字、字母、符号按数学的念法写成汉字，容易读错的多音字换成同音字。
每个输出的字都记着自己来自原文的第几个字，录音的时间点才能对回原文。只影响录音，不影响字幕。"""
import re

D = '零一二三四五六七八九'
# 前面是 2 时念“两”的量词
MEASURE = '个条块份倍步次边种列支根类段层组人家只张颗件样头群座把根本排页句拨轮面队行片对双道'
GREEK = dict(zip('αβγδεζηθικλμνξοπρστυφχψωΓΔΘΛΞΠΣΦΨΩ', '阿尔法 贝塔 伽马 德尔塔 艾普西隆 泽塔 伊塔 西塔 约塔 卡帕 兰布达 谬 纽 克西 奥密克戎 派 柔 西格马 套 宇普西隆 斐 凯 普赛 欧米伽 大伽马 大德尔塔 大西塔 大兰布达 大克西 大派 大西格马 大斐 大普赛 大欧米伽'.split()))
SYMBOL = {'+': '加', '−': '负', '-': '负', '×': '乘', '÷': '除以', '=': '等于', '≠': '不等于', '<': '小于', '>': '大于', '≤': '小于等于', '≥': '大于等于', '≈': '约等于', '°': '度', '%': '', '∞': '无穷', '√': '根号'}
# 换成读音相同、不会读错的字；两边字数必须相同
SAME = [l.split() for l in '''
行列式 航列式
行向量 航向量
行变换 航变换
行空间 航空间
重根 虫根
重数 虫数
重积分 虫积分
重合 虫合
重新 虫新
重复 虫复
重叠 虫叠
重演 虫演
不重样 不虫样
数重了 数虫了
都不重 都不虫
往下长 往下涨
幂 密
'''.strip().split('\n')]

# 要看上下文才知道读音的，用正则；换上的字数也必须相同。“数一数”“量一量”只差声调，模型自己念得对，不用换
CONTEXT = [(re.compile(a), b) for a, b in [
    (r'奇(?=数)', '基'),
    (r'重(?=来)', '虫'),
    (r'(?<=不)重(?=，一条)', '虫'),
    (r'(?<![边周样多棱绳弧径延变米总道么最])长(?=[出大成得]|什么样|多高)|(?<=彼)长|(?<=越)长(?=越高)', '涨'),
    (r'(?<=[一二两三四五六七八九十0-9每a叫说])行(?!不|吗|吧)|(?<=[0-9a] )行(?!不|吗|吧)', '航'),
    (r'(?<!其)中(?= ?\d+ ?个)|中(?=了！)', '众'),
    (r'削', '消'),
    (r'长(?=高|了出)|(?<=[左右]边)长(?=出)|(?<=一起)长(?=，一起矮)', '涨'),
    (r'系(?=一根绳)', '记'),
    (r'露(?=馅)', '漏'),
]]


def integer(n):
    """0 以上的整数 → 汉字"""
    n = int(n)
    if n == 0:
        return '零'

    def four(x):
        s, zero = '', False
        for u, v in (('千', 1000), ('百', 100), ('十', 10), ('', 1)):
            q, x = divmod(x, v)
            if q:
                s += ('零' if zero and s else '') + D[q] + u
                zero = False
            else:
                zero = bool(s)
        return s

    out, need = '', False
    for u, v in (('万亿', 10**12), ('亿', 10**8), ('万', 10**4), ('', 1)):
        q, n = divmod(n, v)
        if q:
            out += ('零' if out and (need or q < 1000) else '') + four(q) + u
            need = False
        elif out:
            need = True
    return out[1:] if out.startswith('一十') else out


def number(s):
    a, _, b = s.replace(',', '').partition('.')
    return integer(a) + ('点' + ''.join(D[int(c)] for c in b) if b else '')


NUM = r'\d+(?:,\d{3})*(?:\.\d+)?'
RULES = [
    # (正则, 函数)；先匹配到的优先
    (rf'({NUM})\s*/\s*({NUM})', lambda m, s: number(m[2]) + '分之' + number(m[1])),
    (rf'({NUM})\s*%', lambda m, s: '百分之' + number(m[1])),
    (r'(\d{4})(?=\s*年(?!级))', lambda m, s: ''.join(D[int(c)] for c in m[1])),
    (NUM, lambda m, s: '两' if m[0] == '2' and s[m.end():m.end() + 2].strip()[:1] in MEASURE and s[m.end():].strip() and s[max(0, m.start() - 2):m.start()].strip()[-1:] != '第' else number(m[0])),
]


def speak(read):
    """→ (念的文字, 每个字对应原文的位置)"""
    for a, b in SAME:
        assert len(a) == len(b), a
        read = read.replace(a, b)
    for pat, b in CONTEXT:
        read = pat.sub(b, read)
    out, src, i = [], [], 0

    def put(t, at):
        out.extend(t)
        src.extend([at] * len(t))

    while i < len(read):
        for pat, fn in RULES:
            m = re.compile(pat).match(read, i)
            if m:
                put(fn(m, read), i)
                i = m.end()
                break
        else:
            c = read[i]
            if c in GREEK:
                put(GREEK[c], i)
            elif c in SYMBOL:
                put(SYMBOL[c], i)
            elif c in '“”‘’《》「」（）()·':
                pass
            elif c == '；':
                put('。', i)
            elif c == '—':
                if not out or out[-1] != '，':
                    put('，', i)
            elif c.isspace():
                # 只在两个英文字母之间留空格
                if out and re.match('[A-Za-z]', out[-1]) and re.match('[A-Za-z]', read[i + 1:i + 2] or ' '):
                    put(' ', i)
            else:
                put(c, i)
            i += 1
    return ''.join(out), src


if __name__ == '__main__':
    for a, b in [
        ('一共 7 个，2 个一组，第 2 个', '一共七个，两个一组，第二个'),
        ('1859 年，数到 78498，只差 130。', '一八五九年，数到七万八千四百九十八，只差一百三十。'),
        ('10 的 100 次方，1005，20008', '十的一百次方，一千零五，两万零八'.replace('两万', '二万')),
        ('虚部不超过 3000000000000', '虚部不超过三万亿'),
        ('π 约等于 3.14159', '派约等于三点一四一五九'),
        ('涨了 50%，剩下 3/4', '涨了百分之五十，剩下四分之三'),
        ('边长是 a，也就是 ab', '边长是a，也就是ab'),
        ('行列式等于 -1', '航列式等于负一'),
        ('有 12 颗糖', '有十二颗糖'),
        ('100000 和 100000000', '十万和一亿'),
        ('10500', '一万零五百'),
        ('2 分之 1，2 倍', '二分之一，两倍'),
        ('奇数的平行线，10 行，每行 5 个，行不行', '基数的平行线，十航，每航五个，行不行'),
        ('边长 5，凭空长出一截，延长出去', '边长五，凭空涨出一截，延长出去'),
        ('投 20 个，中 13 个，其中 3 个', '投二十个，众十三个，其中三个'),
    ]:
        got, src = speak(a)
        assert got == b, (a, got, b)
        assert len(got) == len(src)
    print('say.py 自检通过')
