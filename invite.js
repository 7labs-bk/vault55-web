// Reads ?c=CODE&g=TOKEN. Anything that does not match the patterns the app uses is ignored.
(function () {
  var q = new URLSearchParams(location.search);
  var code = (q.get("c") || "").trim().toUpperCase();
  var gift = (q.get("g") || "").trim().toUpperCase();
  if (!/^[A-Z]{3,8}-[0-9]{2,4}$/.test(code)) code = "";
  if (!/^[A-Z2-9]{8}$/.test(gift)) gift = "";

  var params = new URLSearchParams();
  if (code) params.set("c", code);
  if (gift) params.set("g", gift);
  var query = params.toString();

  if (code) {
    document.getElementById("code").textContent = code;
  } else {
    document.getElementById("code-label").hidden = true;
    document.getElementById("code").hidden = true;
    document.getElementById("how").textContent = "Ask your friend for their code: it gives new players a welcome gift of Coins.";
  }
  if (gift) document.getElementById("gift").hidden = false;

  // The Play Store keeps the referrer through the install, so the app can find the code.
  var store = "https://play.google.com/store/apps/details?id=com.sevenlabs.vault55";
  if (query) store += "&referrer=" + encodeURIComponent(query);
  document.getElementById("store").href = store;
  var onIos = /iPhone|iPad|iPod/i.test(navigator.userAgent);
  if (onIos) {
    document.getElementById("store").href = "https://apps.apple.com/app/id6841594012";
    document.getElementById("store").textContent = "Get Gold Vault on the App Store";
  }

  var app = "vault55://invite" + (query ? "?" + query : "");
  document.getElementById("open").href = app;
  // Try the app once; if it is not installed the page simply stays.
  if (query && /Android/i.test(navigator.userAgent)) {
    setTimeout(function () { location.href = app; }, 300);
  }
})();
