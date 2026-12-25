/* Keep the standalone games connected to the rest of Kram.bio. */
(() => {
  const nav = document.createElement('nav');
  nav.className = 'kram-game-nav';
  nav.setAttribute('aria-label', 'Kram.bio');
  [['/', 'Kram Not Mark'], ['/writing/', 'Writing'], ['/tweets/', 'Tweets'], ['/artifacts/', 'Artifacts'], ['/about/', 'About']].forEach(([page, label]) => {
    const link = document.createElement('a');
    link.href = page;
    link.textContent = label;
    nav.appendChild(link);
  });
  const style = document.createElement('style');
  style.textContent = `
    .kram-game-nav{box-sizing:border-box;display:flex;align-items:center;flex-wrap:wrap;gap:0 24px;width:100%;max-width:1360px;margin:0 auto;padding:10px 26px;font:inherit;font-size:14px;line-height:1.4}
    .kram-game-nav a{display:flex;align-items:center;min-height:44px;color:inherit;text-decoration:none;text-underline-offset:4px}
    .kram-game-nav a:first-child{margin-right:auto;font-weight:600}
    .kram-game-nav a:hover{text-decoration:underline}
    .kram-game-nav a:focus-visible{outline:2px solid currentColor;outline-offset:4px}
    @media(max-width:600px){
      .kram-game-nav{padding:6px 16px;gap:0 10px;justify-content:space-between;font-size:14px}
      .kram-game-nav a:first-child{width:100%}
    }
    @media print{.kram-game-nav{display:none}}
  `;
  document.head.appendChild(style);
  document.body.prepend(nav);
  document.querySelector('.nb-footer')?.remove();
})();
