// トップページの言語切り替え。日本語は index.html の本文が正本で、ここには他の言語だけを置く。
// 選んだ言語は URL の #<言語ID> に持たせる（端末には保存しない）。
(() => {
  'use strict';

  const TEXTS = {
    'en': {
      title: "Babel Cat's Tower",
      description: 'An idle incremental game starring Rex, a cat with a dog name.',
      name: 'Rex',
      quote: '"If I build a tower so tall it reaches the sky and look down on every cat, surely my heart will heal!"',
      intro: 'An idle incremental game starring Rex, a cat with a dog name.',
      start: 'Start building now!',
      collapse: 'No matter how many times your tower falls, rebuild and grow stronger with every Prestige',
      idle: 'Just assign worker cats, then let them work',
      hunt: 'Hunt, hunt, and hunt some more',
      release: 'Planned release',
      steamDate: '2027',
      googleDate: '2027',
      appleDate: '2027',
      support: 'Support',
      bugReport: 'Bug Report / Feedback',
      terms: 'Terms of Service',
      privacy: 'Privacy Policy',
      altHero: 'A calico cat running with bricks while cats in hard hats build a tower',
      altCollapse: 'Worker cats fleeing a collapsing tower',
      altIdle: 'A worker cat pointing at a sign with a picture of a tower',
      altHunt: 'A cat leaping with its claws out',
    },
    'zh-Hans': {
      title: '巴别猫之塔',
      description: '名字像狗一样的主人公（猫）旺财登场的放置增量游戏。',
      name: '旺财',
      quote: '“只要盖一座高——到天上的塔，俯视全天下的猫，我的心伤也一定能够痊愈！”',
      intro: '名字像狗一样的主人公（猫）旺财登场的放置增量游戏。',
      start: '现在就开始建造吧！',
      collapse: '无论崩塌多少次都能重建，靠转生不断变强',
      idle: '分配好劳动猫，然后放着不管就行',
      hunt: '狩猎、狩猎、再狩猎',
      release: '预计发售',
      steamDate: '2027年',
      googleDate: '2027年',
      appleDate: '2027年',
      support: '帮助与反馈',
      bugReport: '问题反馈与建议',
      terms: '用户协议',
      privacy: '隐私政策',
      altHero: '抱着砖块奔跑的三花猫，和戴着安全帽建塔的猫咪们',
      altCollapse: '从崩塌的塔下逃跑的劳动猫们',
      altIdle: '指着塔的招牌的劳动猫',
      altHunt: '挥爪飞扑的猫',
    },
    'zh-Hant': {
      title: '巴別貓之塔',
      description: '名字像狗一樣的主角（貓）旺財登場的放置增量遊戲。',
      name: '旺財',
      quote: '「只要蓋一座高——到天上的塔，俯視全天下的貓，我的心傷也一定能夠痊癒！」',
      intro: '名字像狗一樣的主角（貓）旺財登場的放置增量遊戲。',
      start: '現在就開始建造吧！',
      collapse: '無論崩塌多少次都能重建，靠轉生不斷變強',
      idle: '分配好勞動貓，然後放著不管就行',
      hunt: '狩獵、狩獵、再狩獵',
      release: '預計發售',
      steamDate: '2027年',
      googleDate: '2027年',
      appleDate: '2027年',
      support: '協助與意見回饋',
      bugReport: '問題回報與建議',
      terms: '服務條款',
      privacy: '隱私權政策',
      altHero: '抱著磚塊奔跑的三花貓，和戴著安全帽蓋塔的貓咪們',
      altCollapse: '從崩塌的塔下逃跑的勞動貓們',
      altIdle: '指著塔的招牌的勞動貓',
      altHunt: '揮爪飛撲的貓',
    },
    'ko': {
      title: '바베냥의 탑',
      description: '개한테 붙일 법한 ‘바둑이’라는 이름의 주인공(고양이)이 등장하는 방치형 게임.',
      name: '바둑이',
      quote: '“하늘까지 닿는 높—은 탑을 쌓아서, 모든 고양이를 내려다보면, 내 마음의 상처도 아물 것이 틀림없다!”',
      intro: '개한테 붙일 법한 ‘바둑이’라는 이름의 주인공(고양이)이 등장하는 방치형 게임.',
      start: '지금 바로 건설을 시작해 보세요!',
      collapse: '몇 번이고 무너져도 다시 세우고, 프레스티지로 쑥쑥 강하게',
      idle: '노동냥을 배치하고 방치하기만 하면 끝',
      hunt: '사냥하고, 사냥하고, 또 사냥하라',
      release: '출시 예정',
      steamDate: '2027년',
      googleDate: '2027년',
      appleDate: '2027년',
      support: '고객 지원',
      bugReport: '버그 신고·의견',
      terms: '이용약관',
      privacy: '개인정보 처리방침',
      altHero: '벽돌을 안고 달리는 삼색 고양이와 안전모를 쓰고 탑을 쌓는 고양이들',
      altCollapse: '무너지는 탑에서 달아나는 노동냥들',
      altIdle: '탑 그림 간판을 가리키는 노동냥',
      altHunt: '발톱을 세우고 덤벼드는 고양이',
    },
  };
  const LANGS = ['ja', ...Object.keys(TEXTS)];

  // 判定規則はゲーム本体の src/logic/locale-resolution.ts と揃える（該当なしは英語）
  function detectLang(tag) {
    const [language, second] = String(tag || '').toLowerCase().split(/[-_]/);
    if (language === 'ja' || language === 'ko') return language;
    if (language === 'zh') {
      if (second === undefined || ['hans', 'cn', 'sg'].includes(second)) return 'zh-Hans';
      if (['hant', 'tw', 'hk', 'mo'].includes(second)) return 'zh-Hant';
    }
    return 'en';
  }

  // URL の値は対応言語の一覧にあるものだけ受け付ける
  function currentLang() {
    const requested = location.hash.slice(1);
    return LANGS.includes(requested) ? requested : detectLang(navigator.language);
  }

  const textNodes = [...document.querySelectorAll('[data-i18n]')];
  const altNodes = [...document.querySelectorAll('[data-i18n-alt]')];
  const legalLinks = [...document.querySelectorAll('[data-legal]')];
  const description = document.querySelector('meta[name="description"]');
  const logo = document.getElementById('logo');
  const select = document.getElementById('lang');

  // 日本語へ戻せるよう、書き換える前の本文を控える
  const ja = { title: logo.alt, description: description.content };
  for (const el of textNodes) ja[el.dataset.i18n] = el.textContent;
  for (const el of altNodes) ja[el.dataset.i18nAlt] = el.alt;

  function apply(lang) {
    const texts = lang === 'ja' ? ja : TEXTS[lang];
    document.documentElement.lang = lang;
    document.title = texts.title;
    description.content = texts.description;
    for (const el of textNodes) el.textContent = texts[el.dataset.i18n];
    for (const el of altNodes) el.alt = texts[el.dataset.i18nAlt];
    for (const el of legalLinks) el.href = `${el.dataset.legal}#${lang}`;
    logo.src = `images/logo_${lang}.svg`;
    logo.alt = texts.title;
    select.value = lang;
  }

  select.addEventListener('change', () => {
    history.replaceState(null, '', `#${select.value}`);
    apply(select.value);
  });
  window.addEventListener('hashchange', () => apply(currentLang()));
  apply(currentLang());
  select.hidden = false;
})();
