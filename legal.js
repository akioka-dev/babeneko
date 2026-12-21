// 規約・ポリシーで読んでいる言語を、トップへ戻るリンクに引き継ぐ
(() => {
  'use strict';
  const LANGS = ['ja', 'en', 'zh-Hans', 'zh-Hant', 'ko'];
  const back = document.querySelector('.top-nav a');
  const sync = () => {
    const lang = location.hash.slice(1);
    back.href = LANGS.includes(lang) ? `index.html#${lang}` : 'index.html';
  };
  window.addEventListener('hashchange', sync);
  sync();
})();
