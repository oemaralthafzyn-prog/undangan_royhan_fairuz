/* royal-theme.js — tema emerald & emas (mengikuti desain referensi)
   Pasang dengan satu baris sebelum </body> di index.html:
   <script src="royal-theme.js"></script>                                  */
(function () {
  var DEFS =
    '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' +
    '<linearGradient id="rfG" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="#8a5a12"/><stop offset=".3" stop-color="#e9c565"/>' +
    '<stop offset=".5" stop-color="#fff1b8"/><stop offset=".75" stop-color="#c9962f"/>' +
    '<stop offset="1" stop-color="#f5d98a"/></linearGradient>' +
    '<g id="rfLeaf"><path d="M0 0C6-10 21-10 30 0C21 10 6 10 0 0Z" fill="url(#rfG)" stroke="#4a2f05" stroke-width=".8"/>' +
    '<path d="M0 0C6-10 21-10 30 0C16-3.5 6-3.5 0 0Z" fill="#fff6cf" opacity=".5"/>' +
    '<path d="M2 0H26" stroke="#4a2f05" stroke-width=".7" opacity=".7"/></g>' +
    '</defs></svg>';

  function stem(d, w) {
    return '<path d="' + d + '" fill="none" stroke="#4a2f05" stroke-width="' + (w + 1.8) + '" stroke-linecap="round"/>' +
      '<path d="' + d + '" fill="none" stroke="url(#rfG)" stroke-width="' + w + '" stroke-linecap="round"/>' +
      '<path d="' + d + '" fill="none" stroke="#fff3c4" stroke-width=".7" opacity=".7" stroke-linecap="round" transform="translate(-.7 -.7)"/>';
  }
  function leaf(x, y, a, s) {
    return '<use href="#rfLeaf" transform="translate(' + x + ' ' + y + ') rotate(' + a + ') scale(' + s + ')"/>';
  }
  function pearl(x, y, r) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#rfG)" stroke="#4a2f05" stroke-width=".7"/>';
  }
  function rosette(cx, cy) {
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="14" fill="url(#rfG)" stroke="#4a2f05" stroke-width=".9"/>';
    for (var i = 0; i < 6; i++) {
      var t = i * Math.PI / 3;
      s += '<circle cx="' + (cx + 8.5 * Math.cos(t)).toFixed(1) + '" cy="' + (cy + 8.5 * Math.sin(t)).toFixed(1) +
        '" r="4.3" fill="#f6dc8e" stroke="#4a2f05" stroke-width=".6"/>';
    }
    return s + '<circle cx="' + cx + '" cy="' + cy + '" r="4.4" fill="#0a3322" stroke="#e9c565" stroke-width="1.2"/>';
  }

  function ornament(cls) {
    var L = 'fill="none" stroke="#e0b556" vector-effect="non-scaling-stroke"';
    return '<svg class="orn ' + cls + '" viewBox="0 0 190 190" aria-hidden="true">' +
      '<path d="M0 14H92" ' + L + ' stroke-width="2"/><path d="M0 19H82" ' + L + ' stroke-width="1" opacity=".7"/>' +
      '<path d="M176 190V118" ' + L + ' stroke-width="2"/><path d="M171 190V112" ' + L + ' stroke-width="1" opacity=".7"/>' +
      stem('M70 14C105 14 142 16 162 44C174 62 166 88 146 88C130 88 124 70 136 64C145 60 151 68 146 72', 3.2) +
      stem('M176 120C176 112 170 108 160 104C140 96 112 108 106 88C102 72 116 62 127 70C134 76 128 84 122 80', 3.2) +
      leaf(80, 14, 52, 1) + leaf(104, 15, 48, .95) + leaf(128, 19, 45, .85) +
      leaf(92, 14, -35, .5) + leaf(116, 15, -30, .45) +
      leaf(176, 152, 222, 1) + leaf(176, 134, 215, .85) +
      leaf(152, 101, 250, .8) + leaf(140, 101, 120, .8) +
      leaf(164, 30, -55, .9) + leaf(164, 30, 28, .75) + leaf(164, 30, 95, .8) +
      pearl(120, 46, 2.6) + pearl(104, 40, 2.2) + pearl(100, 72, 2.4) + pearl(132, 114, 2.4) +
      rosette(164, 30) + pearl(146, 72, 3) + pearl(122, 80, 3) +
      '</svg>';
  }

  function frame() {
    var d = document.createElement('div');
    d.className = 'rf';
    d.innerHTML = '<i class="t"></i><i class="t2"></i><i class="l"></i><i class="l2"></i>' +
      '<i class="r"></i><i class="r2"></i><i class="b"></i><i class="b2"></i>' +
      ornament('tr') + ornament('bl');
    return d;
  }

  var CSS = [
    '.cover-ornate-svg,.hero-border-svg{display:none!important}',
    'body{background:#062619!important}',
    '.cover-overlay{background:#041a11!important}',
    '.cover-inner{background:radial-gradient(ellipse at 50% 40%,#0f4a33 0%,#0a3322 62%,#072518 100%)!important}',
    '.hero{background:radial-gradient(ellipse at 50% 30%,#0f4a33 0%,#0a3322 65%,#062619 100%)!important}',
    /* bingkai garis emas */
    '.rf{position:absolute;inset:0;pointer-events:none;z-index:1;--orn:clamp(105px,30vw,150px);--a:calc(var(--orn)*.0737);--b:calc(var(--orn)*.1);',
    '--gh:linear-gradient(90deg,#b8862c,#f0cf72,#c9962f,#f0cf72,#b8862c);--gv:linear-gradient(180deg,#b8862c,#f0cf72,#c9962f,#f0cf72,#b8862c)}',
    '.hero-frame-wrap .rf{--orn:clamp(120px,30vw,190px)}',
    '.rf i{position:absolute;display:block}',
    '.rf .t,.rf .b{height:2px;background:var(--gh)}.rf .t2,.rf .b2{height:1px;background:var(--gh);opacity:.7}',
    '.rf .l,.rf .r{width:2px;background:var(--gv)}.rf .l2,.rf .r2{width:1px;background:var(--gv);opacity:.7}',
    '.rf .t{top:var(--a);left:var(--a);right:var(--orn)}.rf .t2{top:var(--b);left:var(--b);right:var(--orn)}',
    '.rf .l{left:var(--a);top:var(--a);bottom:var(--orn)}.rf .l2{left:var(--b);top:var(--b);bottom:var(--orn)}',
    '.rf .r{right:var(--a);top:var(--orn);bottom:var(--a)}.rf .r2{right:var(--b);top:var(--orn);bottom:var(--b)}',
    '.rf .b{bottom:var(--a);right:var(--a);left:var(--orn)}.rf .b2{bottom:var(--b);right:var(--b);left:var(--orn)}',
    '.rf .orn{position:absolute;width:var(--orn);height:var(--orn);filter:drop-shadow(0 2px 5px rgba(0,0,0,.55))}',
    '.rf .orn.tr{top:0;right:0}.rf .orn.bl{bottom:0;left:0;transform:rotate(180deg)}',
    '.cover-content{padding:calc(var(--orn,120px)*.45) 0 calc(var(--orn,120px)*.5)}',
    '.cover-inner{--orn:clamp(105px,30vw,150px)}',
    '.hero-inner-content{padding-bottom:20px}',
    /* tipografi */
    '.arabic-basmala{background:none!important;-webkit-text-fill-color:#e6bf62!important;color:#e6bf62;filter:none!important}',
    '.cover-kicker,.hero-sub,.hero-honour{font-family:"Cinzel",serif!important;color:#e6c978!important;letter-spacing:.16em!important;font-weight:600}',
    '.cover-content>p,.hero-date{font-family:"Cinzel",serif!important;color:#e6c978!important;letter-spacing:.06em;font-weight:600}',
    '.hero-date{background:transparent!important;box-shadow:none!important;border:1px solid rgba(230,201,120,.55)!important;font-size:.82rem!important}',
    '.cover-names,.hero-names{font-family:"Allura","Great Vibes",cursive!important;line-height:1.05!important}',
    '.name-royhan,.name-fairuz,.hero-royhan,.hero-fairuz{background:linear-gradient(180deg,#f8e6a6 0%,#dcb14f 60%,#b88a2c 100%)!important;-webkit-background-clip:text!important;-webkit-text-fill-color:transparent!important;filter:none!important}',
    '.name-royhan,.name-fairuz{font-size:clamp(2.3rem,9.5vw,3.2rem)!important}',
    '.hero-royhan,.hero-fairuz{font-size:clamp(2.6rem,10vw,4.2rem)!important}',
    '.amp-love,.hero-amp-love{width:auto!important;height:auto!important;background:none!important;-webkit-text-fill-color:#fff!important;filter:none!important;font-family:"Cinzel",serif!important;margin:6px 0!important}',
    '.amp-love-heart{display:none!important}',
    '.amp-love-text,.hero-amp-love .amp-love-text{font-size:0!important;transform:none!important}',
    '.amp-love-text::after{content:"DAN";font-size:.95rem;letter-spacing:.3em;font-weight:600;color:#fff}',
    'html[lang="en"] .amp-love-text::after{content:"AND"}',
    '.cover-doa{font-family:"Cinzel",serif!important;font-style:normal!important;font-size:.72rem!important;letter-spacing:.06em;color:#e6c978!important;padding-left:calc(var(--orn)*.55)!important;text-align:right}'
  ].join('\n');

  function init() {
    var lk = document.createElement('link');
    lk.rel = 'stylesheet';
    lk.href = 'https://fonts.googleapis.com/css2?family=Allura&family=Cinzel:wght@500;600&display=swap';
    document.head.appendChild(lk);
    var st = document.createElement('style');
    st.textContent = CSS;
    document.head.appendChild(st);
    document.body.insertAdjacentHTML('afterbegin', DEFS);
    var c = document.querySelector('.cover-inner');
    var h = document.querySelector('.hero-frame-wrap');
    if (c) c.prepend(frame());
    if (h) h.prepend(frame());
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
  } else {
    module.exports = { ornament: ornament, DEFS: DEFS };
  }
})();
