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
    '<linearGradient id="rfAmp" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="80">' +
    '<stop offset="0" stop-color="#f8dd86"/><stop offset=".32" stop-color="#e0ae45"/>' +
    '<stop offset=".68" stop-color="#ec9f8c"/><stop offset="1" stop-color="#cf7f6b"/></linearGradient>' +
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
  function rosette(cx, cy, k) {
    k = k || 1;
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + 14 * k + '" fill="url(#rfG)" stroke="#4a2f05" stroke-width=".9"/>';
    for (var i = 0; i < 6; i++) {
      var t = i * Math.PI / 3;
      s += '<circle cx="' + (cx + 8.5 * k * Math.cos(t)).toFixed(1) + '" cy="' + (cy + 8.5 * k * Math.sin(t)).toFixed(1) +
        '" r="' + 4.3 * k + '" fill="#f6dc8e" stroke="#4a2f05" stroke-width=".6"/>';
    }
    return s + '<circle cx="' + cx + '" cy="' + cy + '" r="' + 4.4 * k + '" fill="#0a3322" stroke="#e9c565" stroke-width="1.2"/>';
  }

  function ornament(cls) {
    var L = 'fill="none" stroke="#e0b556" vector-effect="non-scaling-stroke"';
    var o = '<svg class="orn ' + cls + '" viewBox="0 0 260 260" aria-hidden="true">' +
      '<path d="M0 14H150" ' + L + ' stroke-width="2"/><path d="M0 19H140" ' + L + ' stroke-width="1" opacity=".7"/>' +
      '<path d="M246 260V150" ' + L + ' stroke-width="2"/><path d="M241 260V140" ' + L + ' stroke-width="1" opacity=".7"/>';
    // batang utama
    o += stem('M120 14C160 14 200 18 226 46C244 68 236 100 212 100C192 100 186 78 202 72C214 68 220 80 212 84', 3.6);
    o += stem('M246 152C246 140 238 130 224 126C196 118 156 134 150 106C146 84 166 74 180 84C188 92 182 102 174 98', 3.6);
    // sulur panjang menyusuri sisi atas ke kiri
    o += stem('M226 46C190 54 150 40 120 58C96 72 76 54 52 64C36 70 24 62 14 52', 2.6);
    // sulur panjang menyusuri sisi kanan ke bawah
    o += stem('M224 126C206 152 214 188 198 216C190 230 196 248 214 254', 2.6);
    // daun sepanjang atas
    var i, xs = [18, 40, 62, 86, 108, 132, 156, 180];
    o += leaf(128, 14, 55, 1.15) + leaf(152, 15, 50, 1.1) + leaf(178, 19, 46, 1) + leaf(200, 28, 42, .9);
    o += leaf(108, 14, -32, .6) + leaf(140, 14, -30, .55) + leaf(168, 16, -28, .5);
    o += leaf(190, 52, 75, .8) + leaf(160, 46, 80, .85) + leaf(134, 52, 68, .8) + leaf(104, 64, 70, .75) + leaf(76, 58, 72, .7) + leaf(48, 64, 68, .65);
    o += leaf(176, 50, -70, .7) + leaf(120, 56, -75, .65) + leaf(88, 60, -70, .6) + leaf(34, 66, -65, .55);
    // daun sepanjang kanan
    o += leaf(246, 196, 220, 1.1) + leaf(246, 172, 214, 1) + leaf(246, 214, 225, .9);
    o += leaf(206, 152, 200, .85) + leaf(210, 178, 195, .85) + leaf(200, 206, 205, .8) + leaf(194, 232, 200, .7);
    o += leaf(216, 150, -18, .7) + leaf(212, 184, -22, .65) + leaf(200, 214, -20, .6);
    o += leaf(186, 118, 250, .9) + leaf(168, 118, 120, .85) + leaf(152, 98, 205, .75) + leaf(214, 100, 20, .7);
    // bunga & mutiara
    o += rosette(222, 36, 1.15) + rosette(176, 90, .6) + rosette(214, 238, .55) + rosette(30, 56, .5);
    var P = [[150, 30, 2.6], [132, 44, 2.2], [112, 40, 2.2], [92, 48, 2.2], [66, 48, 2.2], [150, 126, 2.4], [186, 140, 2.4], [230, 160, 2.4], [232, 196, 2.2], [208, 226, 2.2], [212, 72, 3], [174, 98, 3], [124, 84, 2.4], [100, 98, 2.2]];
    for (i = 0; i < P.length; i++) o += pearl(P[i][0], P[i][1], P[i][2]);
    return o + '</svg>';
  }

  var AMP = '<svg class="amp-mark" viewBox="0 0 80 80" aria-hidden="true"><g fill="none" stroke="url(#rfAmp)" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M40 36C40 36 21 24 21 13C21 7 26 3 32 3C36 3 39 6 40 9C41 6 44 3 48 3C54 3 59 7 59 13C59 24 40 36 40 36Z" fill="url(#rfAmp)" fill-opacity=".18"/>' +
    '<path d="M40 36C25 45 10 58 18 69C26 79 46 77 57 62"/>' +
    '<path d="M40 36C46 49 56 62 63 69C67 73 73 71 75 64"/></g></svg>';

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
    '.rf{position:absolute;inset:0;pointer-events:none;z-index:1;--orn:clamp(140px,40vw,200px);--a:calc(var(--orn)*.0538);--b:calc(var(--orn)*.0731);',
    '--gh:linear-gradient(90deg,#b8862c,#f0cf72,#c9962f,#f0cf72,#b8862c);--gv:linear-gradient(180deg,#b8862c,#f0cf72,#c9962f,#f0cf72,#b8862c)}',
    '.hero-frame-wrap .rf{--orn:clamp(150px,44vw,230px)}',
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
    '.cover-inner{--orn:clamp(140px,40vw,200px)}',
    '.hero-inner-content{padding:calc(var(--orn,150px)*.15) 0 calc(var(--orn,150px)*.2)}','.hero-frame-wrap{padding:36px 14px 28px!important}','.hero-frame-wrap{--orn:clamp(150px,44vw,230px)}','.countdown{grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:8px!important;width:100%}','.count-box{padding:12px 4px!important}.count-num{font-size:1.4rem!important}.count-label{font-size:.62rem!important;letter-spacing:.06em!important}','.hero-date{max-width:100%}',
    /* tipografi */
    '.arabic-basmala{background:none!important;-webkit-text-fill-color:#e6bf62!important;color:#e6bf62;filter:none!important}',
    '.cover-kicker,.hero-sub,.hero-honour{color:#e6c978!important}',
    '.cover-content>p,.hero-date{color:#e6c978!important}',
    '.hero-date{background:transparent!important;box-shadow:none!important;border:1px solid rgba(230,201,120,.55)!important;font-size:.82rem!important}',
    '.cover-names,.hero-names{line-height:1.12!important}',
    '.name-royhan,.hero-royhan{background:linear-gradient(180deg,#f8e6a6 0%,#dcb14f 60%,#b88a2c 100%)!important;-webkit-background-clip:text!important;-webkit-text-fill-color:transparent!important;filter:none!important}',
    '.name-fairuz,.hero-fairuz{background:linear-gradient(180deg,#fde3da 0%,#eba593 50%,#c9755f 100%)!important;-webkit-background-clip:text!important;-webkit-text-fill-color:transparent!important;filter:none!important}',
    '.amp-love,.hero-amp-love{display:block!important;width:auto!important;height:auto!important;background:none!important;filter:drop-shadow(0 2px 6px rgba(0,0,0,.4))!important;margin:4px auto!important;line-height:0}',
    '.amp-mark{width:64px;height:64px}.hero-amp-love .amp-mark{width:78px;height:78px}',
    '.name-royhan,.name-fairuz{font-size:clamp(2.3rem,9.5vw,3.2rem)!important}',
    '.hero-royhan,.hero-fairuz{font-size:clamp(2.6rem,10vw,4.2rem)!important}',
    '.cover-doa{color:#e6c978!important;text-align:center!important;padding:0 18px!important}'
  ].join('\n');

  function init() {
    var st = document.createElement('style');
    st.textContent = CSS;
    document.head.appendChild(st);
    document.body.insertAdjacentHTML('afterbegin', DEFS);
    var c = document.querySelector('.cover-inner');
    var h = document.querySelector('.hero-frame-wrap');
    var nm = {'.name-royhan,.hero-royhan': 'Royhan Althaf<br>Omar', '.name-fairuz,.hero-fairuz': 'Fairuz Aulia<br>Humaira'};
    Object.keys(nm).forEach(function (q) {
      document.querySelectorAll(q).forEach(function (el) { el.innerHTML = nm[q]; });
    });
    var am = document.querySelectorAll('.amp-love,.hero-amp-love');
    for (var k = 0; k < am.length; k++) am[k].innerHTML = AMP;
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
