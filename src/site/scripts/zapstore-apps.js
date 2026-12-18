// Lists the apps Alan publishes on Zapstore, read live from the Zapstore relay.
// Usage in a note: <div id="zapstore-apps"></div><script src="/scripts/zapstore-apps.js" defer></script>
(function () {
  var RELAY = "wss://relay.zapstore.dev";
  var PUBKEY = "57994fb4ff57257acbc174ae754669ee64a31dd4b1ad902755635ca16faad4cd";
  var PROFILE = "https://zapstore.dev/profile/npub127v5ld8l2ujh4j7pwjh823nfaej2x8w5kxkeqf64vdw2zma26nxswlfcwn";

  var root = document.getElementById("zapstore-apps");
  if (!root) return;

  var style = document.createElement("style");
  style.textContent =
    "#zapstore-apps{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:14px;margin:1.2em 0}" +
    "#zapstore-apps .zs-card{display:flex;gap:12px;align-items:flex-start;padding:14px;border:1px solid var(--background-modifier-border);border-radius:12px;background:var(--background-secondary);color:var(--text-normal);text-decoration:none}" +
    "#zapstore-apps .zs-card:hover{border-color:var(--interactive-accent)}" +
    "#zapstore-apps img{width:56px;height:56px;border-radius:12px;flex:none;object-fit:cover}" +
    "#zapstore-apps .zs-name{font-weight:600;margin-bottom:4px}" +
    "#zapstore-apps .zs-sum{font-size:.88em;color:var(--text-muted);line-height:1.35}" +
    "#zapstore-apps .zs-msg{grid-column:1/-1;color:var(--text-muted)}";
  document.head.appendChild(style);

  function message(text) {
    root.innerHTML = "";
    var p = document.createElement("p");
    p.className = "zs-msg";
    p.appendChild(document.createTextNode(text + " "));
    var a = document.createElement("a");
    a.href = PROFILE;
    a.textContent = "Apri la pagina su Zapstore";
    p.appendChild(a);
    root.appendChild(p);
  }

  function tag(ev, name) {
    for (var i = 0; i < ev.tags.length; i++) if (ev.tags[i][0] === name) return ev.tags[i][1];
    return "";
  }

  function render(apps) {
    if (!apps.length) return message("Nessuna app trovata.");
    root.innerHTML = "";
    apps.sort(function (a, b) { return b.created_at - a.created_at; });
    apps.forEach(function (ev) {
      var id = tag(ev, "d");
      var a = document.createElement("a");
      a.className = "zs-card";
      a.href = "https://zapstore.dev/apps/" + encodeURIComponent(id);
      a.target = "_blank";
      a.rel = "noopener";
      var icon = tag(ev, "icon");
      if (/^https:\/\//.test(icon)) {
        var img = document.createElement("img");
        img.src = icon;
        img.alt = "";
        img.loading = "lazy";
        a.appendChild(img);
      }
      var box = document.createElement("div");
      var name = document.createElement("div");
      name.className = "zs-name";
      name.textContent = tag(ev, "name") || id;
      var sum = document.createElement("div");
      sum.className = "zs-sum";
      sum.textContent = tag(ev, "summary");
      box.appendChild(name);
      box.appendChild(sum);
      a.appendChild(box);
      root.appendChild(a);
    });
  }

  message("Carico le app da Zapstore…");
  var apps = {};
  var done = false;
  function finish(ok) {
    if (done) return;
    done = true;
    try { ws.close(); } catch (e) {}
    var list = Object.keys(apps).map(function (k) { return apps[k]; });
    if (list.length || ok) render(list);
    else message("Zapstore non risponde in questo momento.");
  }

  var ws;
  try { ws = new WebSocket(RELAY); } catch (e) { return finish(false); }
  var timer = setTimeout(function () { finish(false); }, 10000);
  ws.onopen = function () {
    ws.send(JSON.stringify(["REQ", "apps", { kinds: [32267], authors: [PUBKEY] }]));
  };
  ws.onmessage = function (m) {
    var msg;
    try { msg = JSON.parse(m.data); } catch (e) { return; }
    if (msg[0] === "EVENT" && msg[2] && msg[2].pubkey === PUBKEY) {
      var ev = msg[2], d = tag(ev, "d");
      if (d && (!apps[d] || apps[d].created_at < ev.created_at)) apps[d] = ev;
    } else if (msg[0] === "EOSE") {
      clearTimeout(timer);
      finish(true);
    }
  };
  ws.onerror = function () { clearTimeout(timer); finish(false); };
})();
