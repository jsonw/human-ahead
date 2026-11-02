/* Human Ahead AI-referral snippet. Stores only AI-attributable landings: source class, referrer host, landing path.
   No cookies, no IP, no user agent. Usage: <script src="https://humanahead.nl/ha-visibility.js" data-key="hak_…" defer></script> */
(function () {
  try {
    var s = document.currentScript || document.querySelector('script[data-key^="hak_"]');
    var key = s && s.getAttribute("data-key");
    if (!key) return;
    var ref = document.referrer || "";
    var hosts = ["chatgpt.com", "chat.openai.com", "openai.com", "perplexity.ai", "copilot.microsoft.com", "bing.com/chat", "gemini.google.com", "bard.google.com", "claude.ai", "chat.mistral.ai", "you.com", "meta.ai", "duck.ai"];
    var isAi = false;
    for (var i = 0; i < hosts.length; i++) if (ref.indexOf(hosts[i]) !== -1) isAi = true;
    if (!isAi) return;
    if (sessionStorage.getItem("ha-ref-sent")) return;
    sessionStorage.setItem("ha-ref-sent", "1");
    var origin = (s && s.src && new URL(s.src).origin) || "";
    var body = JSON.stringify({ key: key, referrer: ref, path: location.pathname });
    if (navigator.sendBeacon) navigator.sendBeacon(origin + "/api/visibility/collect", new Blob([body], { type: "application/json" }));
    else fetch(origin + "/api/visibility/collect", { method: "POST", headers: { "content-type": "application/json" }, body: body, keepalive: true });
  } catch {}
})();
