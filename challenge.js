// Reads ?id=UUID&c=CODE. Anything that does not match the patterns the app uses is ignored.
(function () {
  var q = new URLSearchParams(location.search);
  var id = (q.get("id") || "").trim().toLowerCase();
  var code = (q.get("c") || "").trim().toUpperCase();
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(id)) id = "";
  if (!/^[A-Z]{3,8}-[0-9]{2,4}$/.test(code)) code = "";

  if (code) {
    document.getElementById("code").textContent = code;
  } else {
    document.getElementById("from-label").hidden = true;
    document.getElementById("code").hidden = true;
  }
  if (!id) {
    document.getElementById("state").textContent = "This challenge link is not complete. Ask your friend to send it again.";
    document.getElementById("open").hidden = true;
  }

  var app = new URLSearchParams();
  if (id) app.set("id", id);
  if (code) app.set("c", code);
  var appLink = "vault55://challenge" + (id ? "?" + app.toString() : "");
  document.getElementById("open").href = appLink;

  // The Play Store keeps the referrer through the install: ch=challenge, c=friend code.
  var ref = new URLSearchParams();
  if (id) ref.set("ch", id);
  if (code) ref.set("c", code);
  var store = "https://play.google.com/store/apps/details?id=com.sevenlabs.vault55";
  if (ref.toString()) store += "&referrer=" + encodeURIComponent(ref.toString());
  document.getElementById("store").href = store;
  var onIos = /iPhone|iPad|iPod/i.test(navigator.userAgent);
  if (onIos) {
    document.getElementById("store").href = "https://apps.apple.com/app/id6841594012";
    document.getElementById("store").textContent = "Get Gold Vault on the App Store";
  }

  if (id && /Android/i.test(navigator.userAgent)) {
    setTimeout(function () { location.href = appLink; }, 300);
  }
})();
