// Dates are local calendar dates. contestDate is never presented as the date of a discussion.
// Keep reader-submitted leads attributed until the original discussion is available.
export const gossipUpdated = '2026-11-15';
export const gossipEvents = [
  {
    id: '2026-icpc-xian-problems-and-comments',
    year: 2026, series: 'ICPC', station: '西安', contestDate: '2026-10-18', eventDate: null,
    phase: '赛后', category: '命题与言论', status: '已有原帖',
    title: '四题横跨金银铜，赛后又起“败类”发言风波',
    meme: {
      title: '大窑橙诺', wordplay: '橙诺 / 陈诺',
      explanation: '“橙诺”谐音出题人陈诺的名字，对应西安站的命题与赛后发言争议。',
      image: 'assets/images/gossip/dayao-chengnuo.png', width: 750, height: 1334,
      alt: '大窑橙诺橙味汽水海报，橙色背景上有两瓶汽水与橙子', color: '#ffcf78'
    },
    summary: '选手质疑题目梯度与区分度：同为四题的队伍横跨金、银、铜牌区。赛后群聊中，个别命题成员的“败类”“不配打这个比赛”等措辞又引发争论。',
    details: [
      '知乎赛后评价帖讨论了四题队伍横跨三个奖牌区的情况，焦点包括题目梯度、区分度，以及罚时对同解题数队伍排名的影响。',
      '参与群聊争论的 Piggy 在回答中记录了相关发言，并说明发言者是个别命题成员，不能代表整个出题组；该回答也记述了命题组负责人赛后致歉。',
      '验题人 cutestdfx 的长篇回应承认低估了题目难度、对四题到五题的梯度判断失误，也批评了冒犯选手的措辞；同时给出了团队内部讨论和验题过程的解释。',
      '本条把命题争议与赛后发言放在同一场事件中，具体经过和各方说法见原帖。'
    ],
    zhihuUrl: 'https://www.zhihu.com/question/2090976200508306431/answer/2095220690051936942',
    zhihuQuery: '2026 ICPC 西安 四题 败类',
    sources: [
      { label: '孤注一智 · 四题金银铜与命题分析', url: 'https://www.zhihu.com/question/2090976200508306431/answer/2095220690051936942', type: '赛事讨论' },
      { label: 'cutestdfx · 验题人的复盘与回应', url: 'https://www.zhihu.com/question/2095314417395287225/answer/2095962628971566721', type: '验题方回应' },
      { label: '知乎 · “不配参赛”发言争议', url: 'https://www.zhihu.com/question/2095314417395287225', type: '争议讨论' },
      { label: 'Piggy · 参与群聊争论者的记录', url: 'https://www.zhihu.com/question/2095314417395287225/answer/2095645612444333248', type: '参与者自述' },
      { label: 'lzx · 附聊天截图的回答', url: 'https://www.zhihu.com/question/2095314417395287225/answer/2095461480544073040', type: '公开截图' }
    ],
    note: '“败类”措辞针对部分争论者，不能扩大为整个出题组对全体选手的表态。'
  },
  {
    id: '2026-icpc-wuhan-star-medals',
    year: 2026, series: 'ICPC', station: '武汉', contestDate: '2026-11-01', eventDate: null,
    phase: '赛后', category: '打星与奖牌', status: '已有原帖',
    title: '打星队定制奖牌，赛后引出“请求 DQ”争议',
    meme: {
      title: 'DQ 冰激凌', wordplay: 'DQ / 取消资格',
      explanation: 'DQ 既是冰激凌品牌，也是取消资格的缩写；借这一双关，调侃武汉站的“请求 DQ”争议。',
      image: 'assets/images/gossip/dq-ice-cream.jpg', width: 436, height: 775,
      alt: 'DQ 冰激凌海报，蓝白色杯身上印着 DQ 标志', color: '#f2e6d0'
    },
    summary: '武汉站打星选手定制奖牌，引发对奖牌样式、打星队获奖边界与沟通方式的争论。相关回应提到“请求 DQ（取消资格）”的措辞，进一步激化分歧。',
    details: [
      '事件由打星选手定制奖牌引起：一方把它看作自费留念，另一方质疑使用与赛事奖牌相同的样式，以及不参与获奖的队伍能否自行制作奖牌。',
      '答主“趣味的吃”的回答倾向支持管理方，但也承认沟通中关于 DQ 的措辞过激，并认为所请求的处罚可能过重。回答另提到，定制样式的决定涉及商家，具体经过应结合原帖中的各方回应阅读。',
      '本条记录的是“提出／请求 DQ”引发的争议，不表示相关选手已被正式取消资格。'
    ],
    zhihuUrl: 'https://www.zhihu.com/question/2100957735990866417/answer/2101059936847504668', zhihuQuery: '2026 ICPC 武汉 打星 奖牌 DQ',
    sources: [
      { label: '知乎 · 打星选手定制奖牌争议', url: 'https://www.zhihu.com/question/2100957735990866417', type: '争议讨论' },
      { label: '趣味的吃 · 关于奖牌与“请求 DQ”的回应', url: 'https://www.zhihu.com/question/2100957735990866417/answer/2101059936847504668', type: '支持管理方的评论' }
    ],
    note: '“请求 DQ”与正式处罚有区别；是否实际作出处罚，应以具体处理文件为准。'
  },
  {
    id: '2026-ccpc-jingzhou-wildcards',
    year: 2026, series: 'CCPC', station: '荆州', contestDate: '2026-11-15', eventDate: '2026-11-02',
    phase: '赛前', category: '外卡名额', status: '群公告＋知乎',
    title: '外卡先拿到，报名却要重审：荆州名额口径争议',
    summary: '11 月 2 日群公告称已有 667 队报名，只按 CCPC 委员会给定名单审核 275 个参赛名额和 15 个外卡名额。此前发放或承诺的外卡是否有效，成为争议焦点。',
    details: [
      '留存的报名群聊截图显示，2026 年 11 月 2 日 12:07 的群公告写明：荆州站已报名 667 支队伍，按 CCPC 委员会给定名单审核 275 支参赛队和 15 个外卡队；学校报名超过核定数量时，只通过报名在前的队伍。打星名单另行公布。',
      '群聊参与者解释，CCPC 外卡也属于正式名额，需要纳入委员会统一分配；他们将问题归因为承办方按另一套名额机制理解和发放外卡，导致选手认为已经拿到名额，报名审核时却未必被认可。后一部分是群内对原因的解释。',
      'ForgotDream 在对应知乎回答中质疑委员会和承办方的名额管理，并认为参赛学生通常信任主办方，没有义务自行核对总名额及外卡发放数量。',
      '争议核心是外卡承诺与最终审核口径之间的落差，以及应由谁承担核定名额与通知变更的责任。'
    ],
    zhihuUrl: 'https://www.zhihu.com/question/2100624796606280904/answer/2100628924296446066', zhihuQuery: '2026 CCPC 荆州 外卡 名额',
    sources: [
      { label: 'ForgotDream · 荆州站名额管理讨论', url: 'https://www.zhihu.com/question/2100624796606280904/answer/2100628924296446066', type: '公开评论' },
      { label: '2026-11-02 报名群公告与讨论截图', url: null, type: '读者提供的群聊记录' }
    ],
    note: '具体审核数字来自读者提供的群公告截图；群聊未公开发布到知乎。页面保留文字摘要，知乎链接是相关讨论。'
  },
  {
    id: '2026-icpc-shenyang-extra-slot',
    year: 2026, series: 'ICPC', station: '沈阳', contestDate: '2026-11-15', eventDate: null,
    phase: '赛前', category: '名额分配', status: '已有原帖',
    title: '400 变 401：山东理工多出一队，名额从哪来？',
    meme: {
      title: '401 汽水', wordplay: '400 + 1 / 401',
      explanation: '用“401”汽水的名字，调侃沈阳站多出一支队伍、总数从 400 变为 401 的名额争议。',
      image: 'assets/images/gossip/401-soda.jpg', width: 530, height: 700,
      alt: '401 汽水黄色海报，玻璃瓶旁写着“我喝的是401”', color: '#ffd649'
    },
    summary: '参赛手册列出山东理工大学三支队伍，热身赛榜单却出现第四支、总队数由 400 变为 401。自述同校选手的答主质疑：名单公布后追加名额，依据是什么？',
    details: [
      '知乎答主“杨丶老爹”自述来自山东理工大学：按网络赛排名获得两个正式名额，加上申请的一个女队名额，共三支队伍，均列入参赛手册。',
      '该回答对照参赛手册、热身赛榜单及报名情况，指出手册未列出的第四支同校队伍出现在榜单中，总队数从 400 增至 401；并称新增队伍成员在 11 月 11 日才得知取得名额。',
      '质疑集中于追加名额的规则依据、公示时间与对其他学校是否公平。回答还提出校内报名管理权限变更的问题；本文仅概括其质疑，不推断背后的动机。',
      '原回答属于同校选手的公开质疑。条目同时提供官方分配规则与热身赛榜单供对照，截至本次整理尚未补入主办方对该额外名额的公开回应。'
    ],
    zhihuUrl: 'https://www.zhihu.com/question/2101778407558270995', zhihuQuery: '2026 ICPC 沈阳 401 名额',
    sources: [
      { label: '知乎 · 沈阳站讨论（含杨丶老爹的回答）', url: 'https://www.zhihu.com/question/2101778407558270995', type: '同校选手质疑' },
      { label: 'ICPC 北京总部 · 沈阳站名额分配说明', url: 'https://icpc.pku.edu.cn/tzgg/2b4f6bc1a27d4b4c91b6b5a4c78f97f3.htm', type: '官方规则入口' },
      { label: 'XCPCIO · 沈阳站热身赛榜单', url: 'https://board.xcpcio.com/icpc/51st/shenyang-warmup', type: '榜单对照' }
    ],
    note: '记录截至 2026-11-15。热身赛总队数不直接等同于正式赛获奖队数；额外名额的性质与审批依据仍待回应。'
  }
];

export const gossipDate = event => event.eventDate || event.contestDate || null;
export const gossipTerms = event => [event.title, event.year, event.series, event.station, event.category, event.summary, ...event.details, event.meme?.title, event.meme?.wordplay, event.meme?.explanation].filter(Boolean).join(' ').toLocaleLowerCase();

export function filterGossip(events, params) {
  const q = (params.get('q') || '').trim().toLocaleLowerCase();
  const matches = (key, value) => !params.get(key) || params.get(key) === 'all' || params.get(key) === String(value);
  const direction = params.get('order') === 'oldest' ? 1 : -1;
  return events.filter(event => matches('year', event.year) && matches('series', event.series) && matches('station', event.station) && (!q || gossipTerms(event).includes(q)))
    .sort((a, b) => {
      const year = direction * (a.year - b.year);
      if (year) return year;
      const aDate = gossipDate(a), bDate = gossipDate(b);
      if (!aDate || !bDate) return aDate ? -1 : bDate ? 1 : a.id.localeCompare(b.id);
      return direction * aDate.localeCompare(bDate) || a.id.localeCompare(b.id);
    });
}
