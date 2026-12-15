/* Tema: sayfa çizilmeden önce uygulanır (yanıp sönme olmasın). Varsayılan koyu. */
(function () {
  var t = "dark";
  try {
    var v = localStorage.getItem("oda-theme");
    if (v === "light" || v === "dark") t = v;
  } catch (e) {}
  document.documentElement.setAttribute("data-theme", t);
  var m = document.querySelector('meta[name="theme-color"]');
  if (m) m.setAttribute("content", t === "light" ? "#F2F4F8" : "#10131A");
})();
