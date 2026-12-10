/* Interactive padas on the 27-nakshatra wheel (MB-VA): the wheel SVG is placed inline,
   108 invisible wedges sit over the pada ring (r 318–342 around 700,850), and pointing at one shows a small tip. */
(function () {
  var TH = {
    en: [["Dharma", "Path, purpose, principles"], ["Artha", "Resources, stability, results"], ["Kama", "Desires, interests, connections"], ["Moksha", "Liberation, inner world"]],
    ru: [["Дхарма", "Путь, цель, принципы"], ["Артха", "Ресурсы, устойчивость, результат"], ["Кама", "Желания, интересы, связи"], ["Мокша", "Освобождение, внутренний мир"]],
  };
  var CX = 700, CY = 850, R1 = 318, R2 = 342, W = 40 / 12; // 3°20′ per pada
  var lang = function () { return document.documentElement.lang === "ru" ? "ru" : "en"; };
  var tip = document.createElement("div"); tip.className = "pada-tip"; tip.hidden = true; document.body.appendChild(tip);
  function pt(r, a) { a = a * Math.PI / 180; return (CX + r * Math.cos(a)).toFixed(2) + "," + (CY + r * Math.sin(a)).toFixed(2); }
  function dms(x) { var d = Math.floor(x + 1e-9), m = Math.round((x - d) * 60); if (m === 60) { d++; m = 0; } return d + "°" + (m < 10 ? "0" : "") + m + "′"; }
  function wedges() {
    var g = '<g class="pada-hits">';
    for (var k = 0; k < 27; k++) for (var p = 1; p <= 4; p++) {
      var a0 = -90 - (k * 4 + p - 1) * W, a1 = a0 - W; // counter-clockwise from the top
      g += '<path data-k="' + k + '" data-p="' + p + '" d="M' + pt(R1, a0) + "L" + pt(R2, a0) + "A" + R2 + "," + R2 + " 0 0 0 " + pt(R2, a1) + "L" + pt(R1, a1) + "A" + R1 + "," + R1 + ' 0 0 1 ' + pt(R1, a0) + 'Z"/>';
    }
    return g + "</g>";
  }
  function text(k, p) {
    var L = lang(), N = window.__NAK || [], n = N[k] || [], t = TH[L][p - 1];
    var start = (k * 4 + p - 1) * W, sg = Math.floor(start / 30);
    var SIGN = L === "ru" ? ["Овен","Телец","Близнецы","Рак","Лев","Дева","Весы","Скорпион","Стрелец","Козерог","Водолей","Рыбы"] : ["Aries","Taurus","Gemini","Cancer","Leo","Virgo","Libra","Scorpio","Sagittarius","Capricorn","Aquarius","Pisces"];
    return '<b>' + (n[L === "ru" ? 1 : 0] || "") + " · " + (L === "ru" ? "пада " : "pada ") + p + "</b><span><strong>" + t[0] + "</strong> — " + t[1] + "</span><small>" + SIGN[sg] + " " + dms(start - sg * 30) + " – " + dms(start + W - sg * 30) + "</small>";
  }
  function show(e, el) {
    tip.innerHTML = text(+el.getAttribute("data-k"), +el.getAttribute("data-p")); tip.hidden = false;
    var x = e.clientX, y = e.clientY, w = tip.offsetWidth, h = tip.offsetHeight;
    tip.style.left = Math.max(8, Math.min(innerWidth - w - 8, x - w / 2)) + "px";
    tip.style.top = (y - h - 16 < 8 ? y + 18 : y - h - 16) + "px";
    document.querySelectorAll(".pada-hits .on").forEach(function (x) { x.classList.remove("on"); }); el.classList.add("on");
  }
  function hide() { tip.hidden = true; document.querySelectorAll(".pada-hits .on").forEach(function (x) { x.classList.remove("on"); }); }
  function inline(a) {
    if (!a || a.dataset.inl) return; a.dataset.inl = "1";
    var img = a.querySelector("img"); if (!img) return;
    fetch(img.getAttribute("src")).then(function (r) { return r.ok ? r.text() : Promise.reject(); }).then(function (svg) {
      var box = document.createElement("div"); box.className = a.className + " wl-inline"; box.innerHTML = svg;
      var s = box.querySelector("svg"); if (!s) return;
      s.removeAttribute("width"); s.removeAttribute("height"); s.setAttribute("role", "img"); s.setAttribute("aria-label", img.alt);
      s.insertAdjacentHTML("beforeend", wedges());
      s.addEventListener("pointermove", function (e) { var el = e.target.closest && e.target.closest(".pada-hits path"); if (el) show(e, el); else hide(); });
      s.addEventListener("pointerleave", hide);
      s.addEventListener("click", function (e) { var el = e.target.closest && e.target.closest(".pada-hits path"); if (el) show(e, el); });
      a.replaceWith(box);
    }).catch(function () { a.dataset.inl = ""; });
  }
  function run() { inline(document.querySelector(".nakwheel a." + (lang() === "ru" ? "wl-ru" : "wl-en"))); }
  addEventListener("scroll", hide, { passive: true });
  new MutationObserver(run).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();
