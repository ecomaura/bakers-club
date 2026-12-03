(function () {
  var WA_NUMBER = "919999999999";
  var btn = document.querySelector(".menu-btn"), nav = document.getElementById("nav");
  if (btn) btn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });

  document.querySelectorAll(".chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      document.querySelectorAll(".chip").forEach(function (c) { c.classList.remove("on"); });
      chip.classList.add("on");
      var f = chip.dataset.filter;
      document.querySelectorAll("#products .pcard").forEach(function (card) {
        card.hidden = !(f === "All" || card.dataset.cat === f);
      });
    });
  });
  var hash = location.hash.replace("#", "");
  var pre = hash && document.querySelector('.chip[data-filter="' + hash.charAt(0).toUpperCase() + hash.slice(1) + '"]');
  if (pre) pre.click();

  document.querySelectorAll("form[data-wa-form]").forEach(function (form) {
    var q = new URLSearchParams(location.search);
    if (q.get("cake") && form.elements["Cake"]) form.elements["Cake"].value = q.get("cake");
    if (q.get("occasion") && form.elements["Occasion"]) form.elements["Occasion"].value = q.get("occasion");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var lines = ["*" + form.dataset.waForm + " - Baker's Club*"];
      Array.prototype.forEach.call(form.elements, function (el) {
        if (!el.name || el.type === "submit") return;
        if (el.type === "checkbox" && !el.checked) return;
        if (el.value) lines.push(el.name + ": " + el.value);
      });
      window.open("https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
    });
  });
})();
