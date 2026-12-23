/* Cafezeira Tizen v0.3.0 - inspirado no Revera, autoria cafezl.
   ES5 puro p/ Chromium M47 (Samsung MU6100 2017, Tizen 3.0).
   Extensoes: Spotify (OAuth no celular, biblioteca/playlists), equivalente
   YouTube/YT Music sem DRM (Piped/Invidious), Radio Browser, LRCLIB.
   Spotify nao libera device flow p/ apps comuns: tentamos o device flow e,
   se recusado, OAuth PKCE com QR na TV + codigo devolvido pelo celular. */
(function () {
  'use strict';
  var audio = document.getElementById('audio');
  var page = document.getElementById('page');
  var tabsEl = document.getElementById('tabs');
  var TABS = [
    { id: 'home', label: 'Início' },
    { id: 'library', label: 'Biblioteca' },
    { id: 'search', label: 'Buscar' },
    { id: 'now', label: 'Tocando agora' },
    { id: 'ext', label: 'Extensões' },
    { id: 'settings', label: 'Configurações' }
  ];
  var tab = 'home', fromTab = 'home', backFn = null;
  var queue = [], qIdx = -1, current = null, playing = false, resolving = false;
  var panelMode = 'lyrics', lyricsText = '', sleepMin = 0, sleepTimer = null;
  var searchText = '', searchResults = [], searchMode = 'music', homeCache = null;
  var lists = {}, pollTimer = null, editor = null, editorLower = false;
  var GRAD = [['#a85a4e','#6b6a35'],['#8f4a4a','#4a5a61'],['#94456b','#5c5c5c'],['#6d4a7a','#4f423c'],
    ['#5e4a8f','#8f4a32'],['#4a558f','#8f6426'],['#3d6b8f','#8f7a26'],['#357a8f','#7a7a35'],
    ['#357a7a','#6b7a32'],['#357a6b','#5c7a3d'],['#4a7a4a','#8f5a4e']];

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || 'null'); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }
  function favs() { return store('cafezeira_favs') || []; }
  function recents() { return store('cafezeira_recents') || []; }
  function keyOf(it) { return it.spotifyId || it.videoId || it.url || it.name; }
  function isFav(it) { var f = favs(), i; for (i = 0; i < f.length; i++) if (keyOf(f[i]) === keyOf(it)) return true; return false; }
  function ext() { var e = store('cafezeira_ext') || {}; return { spotify: e.spotify !== false, yt: e.yt !== false, radio: e.radio !== false, lyrics: e.lyrics !== false }; }
  function setExt(k, v) { var e = ext(); e[k] = v; store('cafezeira_ext', e); homeCache = null; }
  function seedGrad(name) {
    var h = 0, i; name = name || '?';
    for (i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) & 0x7fffffff;
    var g = GRAD[h % GRAD.length];
    return 'background:-webkit-linear-gradient(135deg,' + g[0] + ',' + g[1] + ');background:linear-gradient(135deg,' + g[0] + ',' + g[1] + ')';
  }
  function fmtDur(ms) { if (!ms) return ''; var s = Math.round(ms / 1000); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
  function norm(s) { return String(s || '').toLowerCase().replace(/\(.*?\)|\[.*?\]/g, ' ').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' '); }

  /* ---------- HTTP ---------- */
  function xhr2(method, url, headers, body, ok, fail) {
    var x = new XMLHttpRequest(); x.open(method, url, true); x.timeout = 20000;
    if (headers) for (var k in headers) if (headers.hasOwnProperty(k)) x.setRequestHeader(k, headers[k]);
    x.onreadystatechange = function () {
      if (x.readyState !== 4) return;
      var data = null; try { data = JSON.parse(x.responseText); } catch (e) {}
      if (x.status >= 200 && x.status < 300) ok(data, x.status, x.responseText);
      else fail(x.status, data, x.responseText);
    };
    x.ontimeout = function () { fail(0, null, ''); };
    x.onerror = function () { fail(0, null, ''); };
    x.send(body || null);
  }
  function xhr(url, ok, fail) { xhr2('GET', url, null, null, function (d) { ok(d); }, function () { fail(); }); }
  function form(obj) { var p = [], k; for (k in obj) if (obj.hasOwnProperty(k)) p.push(encodeURIComponent(k) + '=' + encodeURIComponent(obj[k])); return p.join('&'); }

  /* ---------- radio ---------- */
  var RB = 'https://de1.api.radio-browser.info/json/stations/search?hidebroken=true&order=clickcount&reverse=true&limit=24';
  function toStation(s) {
    return { name: (s.name || '').replace(/^\s+|\s+$/g, ''), url: s.url_resolved || s.url, img: s.favicon || '', kind: 'radio',
      sub: [s.country, (s.tags || '').split(',')[0]].join(' · ').replace(/^ · | · $/g, ''), bitrate: s.bitrate || 0 };
  }
  function fetchStations(qs, ok) {
    xhr(RB + qs, function (list) {
      var out = [], i;
      for (i = 0; i < list.length; i++) { var st = toStation(list[i]); if (st.url && st.url.indexOf('https://') === 0 && st.name) out.push(st); }
      ok(out);
    }, function () { ok([]); });
  }

  /* ---------- foco espacial ---------- */
  var focused = null;
  function focList() {
    var n = document.querySelectorAll('.foc'), out = [], i;
    for (i = 0; i < n.length; i++) if (n[i].offsetParent !== null || n[i].id === 'mini-btn') out.push(n[i]);
    return out;
  }
  function setFocus(el) {
    if (!el) return;
    if (focused) focused.className = focused.className.replace(/\s*focused/g, '');
    focused = el; el.className += ' focused';
    var r = el.getBoundingClientRect();
    if (r.bottom > 1000) page.scrollTop += r.bottom - 980;
    if (r.top < 120 && tab !== 'now') page.scrollTop = Math.max(0, page.scrollTop + r.top - 140);
  }
  function move(dir) {
    var list = focList(); if (!list.length) return;
    if (!focused || list.indexOf(focused) < 0) { setFocus(list[0]); return; }
    var r = focused.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    var best = null, bestScore = 1e18, i;
    for (i = 0; i < list.length; i++) {
      if (list[i] === focused) continue;
      var b = list[i].getBoundingClientRect(), bx = b.left + b.width / 2, by = b.top + b.height / 2;
      var dx = bx - cx, dy = by - cy, score;
      if (dir === 'left' && dx > -10) continue;
      if (dir === 'right' && dx < 10) continue;
      if (dir === 'up' && dy > -10) continue;
      if (dir === 'down' && dy < 10) continue;
      score = (dir === 'left' || dir === 'right') ? Math.abs(dx) + Math.abs(dy) * 3 : Math.abs(dy) + Math.abs(dx) * 3;
      if (score < bestScore) { bestScore = score; best = list[i]; }
    }
    if (best) setFocus(best);
  }
  function focusFirst(sel) { var el = document.querySelector(sel) || focList()[0]; setFocus(el); }

  /* ---------- abas ---------- */
  function renderTabs() {
    var h = '', i;
    for (i = 0; i < TABS.length; i++)
      h += '<div class="tab foc' + (TABS[i].id === tab ? ' active' : '') + '" data-act="tab" data-id="' + TABS[i].id + '">' + TABS[i].label + '</div>';
    tabsEl.innerHTML = h;
  }
  function stopPoll() { if (pollTimer) { clearInterval(pollTimer); pollTimer = null; } }
  function go(id) {
    stopPoll(); backFn = null; editor = null;
    if (id === 'now' && tab !== 'now') fromTab = tab;
    tab = id; renderTabs(); page.scrollTop = 0; updateMini();
    if (id === 'home') renderHome();
    else if (id === 'library') renderLibrary();
    else if (id === 'search') renderSearch();
    else if (id === 'now') renderNow();
    else if (id === 'ext') renderExt();
    else renderSettings();
  }

  /* ---------- capas / cards ---------- */
  function coverHtml(st, cls) {
    if (st.img) return '<div class="' + cls + '" style="' + seedGrad(st.name) + '"><img src="' + esc(st.img) + '" onerror="this.style.display=\'none\'"><div class="note">♪</div></div>';
    return '<div class="' + cls + '" style="' + seedGrad(st.name) + '"><div class="note">♪</div></div>';
  }
  function cardHtml(st, idx, listId) {
    var act = st.kind === 'playlist' ? 'open-playlist' : 'play';
    return '<div class="card foc" data-act="' + act + '" data-list="' + listId + '" data-idx="' + idx + '">' +
      coverHtml(st, 'cover') + '<div class="card-name">' + esc(st.name) + '</div>' +
      '<div class="card-sub">' + esc(st.sub || '') + (st.bitrate ? ' · ' + st.bitrate + ' kbps' : '') + '</div></div>';
  }
  function shelfHtml(title, list, listId) {
    if (!list || !list.length) return '';
    lists[listId] = list;
    var h = '<div class="shelf"><div class="shelf-title">' + esc(title) + '</div><div class="row">', i;
    for (i = 0; i < Math.min(list.length, 8); i++) h += cardHtml(list[i], i, listId);
    return h + '</div></div>';
  }
  function rowHtml(it, idx, listId) {
    return '<div class="trow foc" data-act="play" data-list="' + listId + '" data-idx="' + idx + '">' +
      '<span class="tnum">' + (idx + 1) + '</span>' +
      (it.img ? '<img class="timg" src="' + esc(it.img) + '" onerror="this.style.display=\'none\'">' : '<span class="timg ph">♪</span>') +
      '<span class="tmain"><span class="tname">' + esc(it.name) + '</span><small>' + esc(it.sub || '') + '</small></span>' +
      '<span class="tdur">' + fmtDur(it.duration) + '</span></div>';
  }
  function greeting() { var h = new Date().getHours(); return h < 6 ? 'Boa noite' : h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite'; }

  /* ================= Spotify ================= */
  var SP_SCOPES = 'playlist-read-private playlist-read-collaborative user-library-read user-top-read user-read-private';
  var SP_DEFAULT_REDIRECT = 'https://cafezl.github.io/cafezeira/spotify-callback.html';
  function sp() { return store('cafezeira_spotify') || {}; }
  function spSave(patch) { var s = sp(), k; for (k in patch) if (patch.hasOwnProperty(k)) s[k] = patch[k]; store('cafezeira_spotify', s); return s; }
  function spConnected() { var s = sp(); return !!(s.refresh || s.access); }
  function spToken(cb) {
    var s = sp();
    if (s.access && s.expires && s.expires > Date.now() + 60000) { cb(s.access); return; }
    if (!s.refresh || !s.clientId) { cb(null); return; }
    xhr2('POST', 'https://accounts.spotify.com/api/token',
      { 'Content-Type': 'application/x-www-form-urlencoded' },
      form({ grant_type: 'refresh_token', refresh_token: s.refresh, client_id: s.clientId }),
      function (d) {
        spSave({ access: d.access_token, expires: Date.now() + (d.expires_in || 3600) * 1000, refresh: d.refresh_token || s.refresh });
        cb(d.access_token);
      }, function () { cb(null); });
  }
  function spApi(path, ok, fail) {
    spToken(function (tok) {
      if (!tok) { fail(401); return; }
      xhr2('GET', 'https://api.spotify.com/v1' + path, { Authorization: 'Bearer ' + tok }, null,
        function (d) { ok(d); },
        function (status) {
          if (status === 401) { spSave({ access: null, expires: 0 }); spToken(function (t2) {
            if (!t2) { fail(401); return; }
            xhr2('GET', 'https://api.spotify.com/v1' + path, { Authorization: 'Bearer ' + t2 }, null,
              function (d) { ok(d); }, function (s2) { fail(s2); });
          }); } else fail(status);
        });
    });
  }
  function spTrack(t) {
    if (!t || !t.id) return null;
    var artists = [], i;
    for (i = 0; i < (t.artists || []).length; i++) artists.push(t.artists[i].name);
    return { kind: 'track', spotifyId: t.id, name: t.name, sub: artists.join(', '), artist: artists[0] || '',
      img: t.album && t.album.images && t.album.images.length ? t.album.images[0].url : '',
      duration: t.duration_ms || 0, album: t.album ? t.album.name : '' };
  }
  function spTracks(items, wrapped) {
    var out = [], i, t;
    for (i = 0; i < (items || []).length; i++) { t = spTrack(wrapped ? items[i].track : items[i]); if (t) out.push(t); }
    return out;
  }
  function spPlaylists(ok) {
    spApi('/me/playlists?limit=50', function (d) {
      var out = [], i, p;
      for (i = 0; i < (d.items || []).length; i++) { p = d.items[i]; if (!p) continue;
        out.push({ kind: 'playlist', playlistId: p.id, name: p.name, img: p.images && p.images.length ? p.images[0].url : '',
          sub: (p.tracks ? p.tracks.total : 0) + ' faixas · ' + (p.owner ? p.owner.display_name || '' : '') }); }
      ok(out);
    }, function () { ok([]); });
  }

  /* SHA-256 puro (M47 sem crypto.subtle confiavel) p/ PKCE S256 */
  function sha256(ascii) {
    var K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
    function rr(v, a) { return (v >>> a) | (v << (32 - a)); }
    var H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    var bytes = [], i, j;
    for (i = 0; i < ascii.length; i++) bytes.push(ascii.charCodeAt(i) & 255);
    var bitLen = bytes.length * 8;
    bytes.push(128);
    while (bytes.length % 64 !== 56) bytes.push(0);
    for (i = 7; i >= 0; i--) bytes.push(Math.floor(bitLen / Math.pow(2, i * 8)) & 255);
    var w = new Array(64);
    for (var chunk = 0; chunk < bytes.length; chunk += 64) {
      for (i = 0; i < 16; i++) w[i] = (bytes[chunk + i * 4] << 24) | (bytes[chunk + i * 4 + 1] << 16) | (bytes[chunk + i * 4 + 2] << 8) | bytes[chunk + i * 4 + 3];
      for (i = 16; i < 64; i++) {
        var s0 = rr(w[i - 15], 7) ^ rr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
        var s1 = rr(w[i - 2], 17) ^ rr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
      }
      var a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
      for (i = 0; i < 64; i++) {
        var S1 = rr(e, 6) ^ rr(e, 11) ^ rr(e, 25);
        var ch = (e & f) ^ (~e & g);
        var t1 = (h + S1 + ch + K[i] + w[i]) | 0;
        var S0 = rr(a, 2) ^ rr(a, 13) ^ rr(a, 22);
        var maj = (a & b) ^ (a & c) ^ (b & c);
        var t2 = (S0 + maj) | 0;
        h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
      }
      H = [(H[0] + a) | 0, (H[1] + b) | 0, (H[2] + c) | 0, (H[3] + d) | 0, (H[4] + e) | 0, (H[5] + f) | 0, (H[6] + g) | 0, (H[7] + h) | 0];
    }
    var out = '';
    for (i = 0; i < 8; i++) for (j = 3; j >= 0; j--) out += String.fromCharCode((H[i] >>> (j * 8)) & 255);
    return out;
  }
  function b64url(bin) { return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function randStr(n) {
    var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~', out = '', i, buf = null;
    try { buf = new Uint8Array(n); (window.crypto || window.msCrypto).getRandomValues(buf); } catch (e) { buf = null; }
    for (i = 0; i < n; i++) out += chars.charAt((buf ? buf[i] : Math.floor(Math.random() * 256)) % chars.length);
    return out;
  }
  function qrImg(url, size) {
    return '<img class="qr" width="' + size + '" height="' + size + '" src="https://api.qrserver.com/v1/create-qr-code/?size=' +
      size + 'x' + size + '&margin=12&data=' + encodeURIComponent(url) + '" onerror="this.style.display=\'none\'">';
  }

  /* ================= equivalente YouTube / YT Music =================
     Sem DRM e sem login: busca a mesma musica via Piped/Invidious
     (instancias publicas) e toca o audio (m4a). Pode falhar se a
     instancia cair ou o YouTube bloquear - tentamos a proxima. */
  var PIPED = ['https://pipedapi.kavin.rocks', 'https://pipedapi.adminforge.de', 'https://api.piped.yt'];
  var invInstances = null;
  function invList(cb) {
    if (invInstances) { cb(invInstances); return; }
    xhr('https://api.invidious.io/instances.json', function (list) {
      var out = [], i;
      for (i = 0; i < list.length; i++) {
        var v = list[i][1];
        if (v && v.type === 'https' && v.api && v.cors && v.uri) out.push(v.uri);
      }
      if (!out.length) out = ['https://yt.chocolatemoo53.com'];
      invInstances = out; cb(out);
    }, function () { invInstances = ['https://yt.chocolatemoo53.com']; cb(invInstances); });
  }
  function scoreCand(cand, item) {
    var score = 0, t = norm(cand.title), name = norm(item.name), artist = norm(item.artist || item.sub);
    if (t.indexOf(name) >= 0) score += 50;
    if (artist && norm(cand.author).indexOf(artist) >= 0) score += 30;
    if (artist && t.indexOf(artist) >= 0) score += 15;
    if (item.duration && cand.duration) {
      var diff = Math.abs(item.duration / 1000 - cand.duration);
      score += diff < 3 ? 40 : diff < 10 ? 25 : diff < 30 ? 5 : -40;
    }
    var bad = ['live', 'cover', 'karaoke', 'remix', 'sped up', 'slowed', 'instrumental', 'ao vivo'];
    for (var i = 0; i < bad.length; i++) if (t.indexOf(bad[i]) >= 0 && name.indexOf(bad[i]) < 0) score -= 25;
    if (t.indexOf('official audio') >= 0 || t.indexOf('audio oficial') >= 0) score += 10;
    return score;
  }
  function pickBest(cands, item) {
    var best = null, bs = -1e9, i, s;
    for (i = 0; i < cands.length; i++) { s = scoreCand(cands[i], item); if (s > bs) { bs = s; best = cands[i]; } }
    return best;
  }
  function ytSearchAll(query, cb) {
    /* Piped primeiro (stream costuma vir via proxy), Invidious depois */
    var pi = 0;
    function tryPiped() {
      if (pi >= PIPED.length) { tryInv(); return; }
      var base = PIPED[pi++];
      xhr(base + '/search?q=' + encodeURIComponent(query) + '&filter=music_songs', function (d) {
        var items = (d && d.items) || [], cands = [], i, m;
        for (i = 0; i < items.length; i++) {
          m = /[?&]v=([\w-]{11})/.exec(items[i].url || '');
          if (m) cands.push({ videoId: m[1], title: items[i].title, author: items[i].uploaderName || '', duration: items[i].duration || 0, img: items[i].thumbnail || '', src: 'piped', base: base });
        }
        if (cands.length) cb(cands); else tryPiped();
      }, tryPiped);
    }
    function tryInv() {
      invList(function (insts) {
        var ii = 0;
        function next() {
          if (ii >= insts.length) { cb([]); return; }
          var base = insts[ii++];
          xhr(base + '/api/v1/search?q=' + encodeURIComponent(query) + '&type=video&region=BR', function (list) {
            var cands = [], i;
            for (i = 0; i < (list || []).length; i++) if (list[i].type === 'video' && !list[i].liveNow)
              cands.push({ videoId: list[i].videoId, title: list[i].title, author: list[i].author || '', duration: list[i].lengthSeconds || 0,
                img: list[i].videoThumbnails && list[i].videoThumbnails.length ? list[i].videoThumbnails[0].url : '', src: 'invidious', base: base });
            if (cands.length) cb(cands); else next();
          }, next);
        }
        next();
      });
    }
    tryPiped();
  }
  function ytSearch(query, item, cb) {
    ytSearchAll(query, function (cands) { cb(pickBest(cands, item)); });
  }
  function ytStream(cand, cb) {
    if (cand.src === 'piped') {
      xhr(cand.base + '/streams/' + cand.videoId, function (d) {
        var ss = (d && d.audioStreams) || [], best = null, i;
        for (i = 0; i < ss.length; i++) {
          if (!ss[i].url) continue;
          var mp4 = (ss[i].mimeType || '').indexOf('audio/mp4') === 0 || ss[i].format === 'M4A';
          var br = ss[i].bitrate || 0;
          if (mp4 && br <= 256000 && (!best || br > best.bitrate)) best = { url: ss[i].url, bitrate: br };
        }
        cb(best ? best.url : null);
      }, function () { cb(null); });
    } else {
      xhr(cand.base + '/api/v1/videos/' + cand.videoId + '?region=BR', function (d) {
        var fs = (d && d.adaptiveFormats) || [], best = null, i;
        for (i = 0; i < fs.length; i++) {
          if ((fs[i].type || '').indexOf('audio/mp4') !== 0 || !fs[i].url) continue;
          var br = parseInt(fs[i].bitrate, 10) || 0;
          if (br <= 256000 && (!best || br > best.bitrate)) best = { url: fs[i].url, bitrate: br };
        }
        cb(best ? best.url : null);
      }, function () { cb(null); });
    }
  }
  function resolveTrack(item, cb) {
    var cache = store('cafezeira_ytcache') || {};
    var query = ((item.artist || item.sub || '') + ' ' + item.name + ' official audio').replace(/\s+/g, ' ');
    ytSearch(query, item, function (cand) {
      if (!cand) { cb(null); return; }
      ytStream(cand, function (url) {
        if (!url) { cb(null); return; }
        if (item.spotifyId) { cache[item.spotifyId] = cand.videoId; store('cafezeira_ytcache', cache); }
        cb({ url: url, videoId: cand.videoId, title: cand.title, source: cand.src });
      });
    });
  }
  function fetchLyrics(item) {
    lyricsText = '';
    if (!ext().lyrics || item.kind === 'radio') return;
    xhr('https://lrclib.net/api/get?artist_name=' + encodeURIComponent(item.artist || item.sub || '') +
        '&track_name=' + encodeURIComponent(item.name),
      function (d) {
        if (current === item && d && (d.plainLyrics || d.syncedLyrics)) {
          lyricsText = d.plainLyrics || String(d.syncedLyrics).replace(/\[[0-9:.]+\]/g, '');
          if (tab === 'now' && panelMode === 'lyrics') renderNow();
        }
      }, function () {});
  }

  /* ================= telas ================= */
  function renderHome() {
    var e = ext();
    var head = '<div class="greet">' + greeting() + '</div><div class="greet-sub">Cafezeira' +
      (e.spotify && spConnected() ? ' · Spotify conectado' : '') + (e.radio ? ' · rádio ao vivo' : '') + ' · letras na sua Samsung</div>';
    page.innerHTML = head + '<div id="home-sp"></div><div id="home-main">' +
      (homeCache || '<div class="loading">Carregando prateleiras…</div>') + '</div>';
    focusFirst('.card') || focusFirst('.tab.active');
    if (e.spotify && spConnected()) spPlaylists(function (pls) {
      var el = document.getElementById('home-sp');
      if (el && tab === 'home') el.innerHTML = shelfHtml('Suas playlists do Spotify', pls, 'sp-pl');
    });
    if (homeCache || !e.radio) { if (!e.radio) document.getElementById('home-main').innerHTML = shelfHtml('Tocadas recentemente', recents(), 'recent'); return; }
    var done = 0, parts = {};
    function finish() {
      if (++done < 3) return;
      var h = shelfHtml('Tocadas recentemente', recents(), 'recent') +
        shelfHtml('Rádios em destaque no Brasil', parts.br || [], 'br') +
        shelfHtml('Sertanejo e moda de viola', parts.sert || [], 'sert') +
        shelfHtml('Rock e pop', parts.rock || [], 'rock');
      homeCache = h || '<div class="empty">Sem conexão com o catálogo de rádios.<br>Verifique a internet da TV e volte ao Início.</div>';
      var el = document.getElementById('home-main');
      if (el && tab === 'home') { el.innerHTML = homeCache; if (!document.querySelector('.card.focused')) focusFirst('.card'); }
    }
    fetchStations('&country=Brazil', function (l) { parts.br = l; finish(); });
    fetchStations('&country=Brazil&tag=sertanejo', function (l) { parts.sert = l; finish(); });
    fetchStations('&country=Brazil&tag=rock', function (l) { parts.rock = l; finish(); });
  }

  function renderLibrary() {
    var e = ext(), f = favs(), r = recents();
    var h = '<div class="greet">Biblioteca</div><div id="lib-sp"></div>';
    if (e.spotify && !spConnected())
      h += '<div class="setrow foc" data-act="sp-setup"><div class="t">Conectar Spotify</div><div class="s">Suas playlists e curtidas aqui, login pelo celular</div></div>';
    if (!f.length && !r.length && !spConnected())
      h += '<div class="empty">Nada por aqui ainda.<br>Busque uma música ou toque uma rádio e aperte ♥ para favoritar.</div>';
    h += shelfHtml('Favoritos', f, 'fav') + shelfHtml('Tocadas recentemente', r, 'recent');
    page.innerHTML = h; focusFirst('.card') || focusFirst('.setrow');
    if (e.spotify && spConnected()) {
      spPlaylists(function (pls) {
        var el = document.getElementById('lib-sp');
        if (el && tab === 'library') el.innerHTML = shelfHtml('Playlists do Spotify', pls, 'sp-pl') + '<div id="lib-sp2"></div>';
        spApi('/me/tracks?limit=50', function (d) {
          var el2 = document.getElementById('lib-sp2');
          if (el2 && tab === 'library') el2.innerHTML = shelfHtml('Músicas curtidas', spTracks(d.items, true), 'sp-liked');
        }, function () {});
        spApi('/me/top/tracks?limit=20&time_range=medium_term', function (d) {
          var el2 = document.getElementById('lib-sp2');
          if (el2 && tab === 'library') el2.innerHTML += shelfHtml('Suas mais ouvidas', spTracks(d.items, false), 'sp-top');
        }, function () {});
      });
    }
  }

  function renderTrackList(title, items, listId) {
    stopPoll(); backFn = function () { go('library'); };
    lists[listId] = items;
    var h = '<div class="greet">' + esc(title) + '</div><div class="greet-sub">' + items.length +
      ' faixas · toca pelo equivalente no YouTube, sem DRM</div><div class="tlist">', i;
    for (i = 0; i < items.length; i++) h += rowHtml(items[i], i, listId);
    page.innerHTML = h + '</div>'; page.scrollTop = 0; focusFirst('.trow');
  }
  function openPlaylist(pl) {
    page.innerHTML = '<div class="greet">' + esc(pl.name) + '</div><div class="loading">Carregando faixas do Spotify…</div>';
    focusFirst('.tab.active');
    var items = [];
    function pageFetch(offset) {
      spApi('/playlists/' + pl.playlistId + '/tracks?limit=100&offset=' + offset, function (d) {
        items = items.concat(spTracks(d.items, true));
        if (d.next && items.length < 300) pageFetch(offset + 100);
        else renderTrackList(pl.name, items, 'pl-' + pl.playlistId);
      }, function () {
        page.innerHTML = '<div class="greet">' + esc(pl.name) + '</div><div class="empty">Não consegui carregar. ' +
          'Playlist editorial do Spotify pode estar bloqueada para apps; tente uma sua.</div>';
      });
    }
    pageFetch(0);
  }

  /* ---------- busca ---------- */
  var KEYS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'.split('');
  function renderSearch() {
    var e = ext();
    var modes = '<div id="modes">' +
      '<div class="mode foc' + (searchMode === 'music' ? ' on' : '') + '" data-act="mode" data-id="music">Música · YouTube</div>' +
      (e.spotify && spConnected() ? '<div class="mode foc' + (searchMode === 'spotify' ? ' on' : '') + '" data-act="mode" data-id="spotify">Spotify</div>' : '') +
      (e.radio ? '<div class="mode foc' + (searchMode === 'radio' ? ' on' : '') + '" data-act="mode" data-id="radio">Rádio</div>' : '') + '</div>';
    var h = modes + '<div id="search-box">' + (searchText ? esc(searchText) : '<span class="ph">Buscar…</span>') + '<span class="cursor">|</span></div><div id="kbd">', i;
    for (i = 0; i < KEYS.length; i++) h += '<div class="key foc" data-act="key" data-k="' + KEYS[i] + '">' + KEYS[i] + '</div>';
    h += '<div class="key wide foc" data-act="key" data-k=" ">Espaço</div>' +
      '<div class="key wide foc" data-act="key" data-k="DEL">Apagar</div>' +
      '<div class="key wide foc" data-act="key" data-k="GO">Buscar</div></div>' +
      '<div id="search-results">' + resultsHtml() + '</div>';
    page.innerHTML = h; focusFirst('.key');
  }
  function resultsHtml() {
    if (!searchResults.length) return '<div class="srow"><small>Digite e aperte Buscar.</small></div>';
    lists.search = searchResults;
    var h = '', i;
    for (i = 0; i < Math.min(searchResults.length, 8); i++)
      h += '<div class="srow foc" data-act="play" data-list="search" data-idx="' + i + '">' + esc(searchResults[i].name) +
        '<small>' + esc(searchResults[i].sub || '') + (searchResults[i].duration ? ' · ' + fmtDur(searchResults[i].duration) : '') + '</small></div>';
    return h;
  }
  function doSearch() {
    if (!searchText) return;
    var el = document.getElementById('search-results');
    if (el) el.innerHTML = '<div class="srow"><small>Buscando…</small></div>';
    function done(list) {
      searchResults = list;
      var e2 = document.getElementById('search-results');
      if (e2) { e2.innerHTML = resultsHtml(); if (list.length) focusFirst('.srow'); }
    }
    if (searchMode === 'radio') fetchStations('&name=' + encodeURIComponent(searchText), done);
    else if (searchMode === 'spotify')
      spApi('/search?type=track&limit=20&market=BR&q=' + encodeURIComponent(searchText),
        function (d) { done(spTracks(d.tracks ? d.tracks.items : [], false)); }, function () { done([]); });
    else {
      ytSearchAll(searchText, function (cands) {
        var out = [], i;
        for (i = 0; i < Math.min(cands.length, 20); i++)
          out.push({ kind: 'track', videoId: cands[i].videoId, name: cands[i].title, sub: cands[i].author,
            artist: cands[i].author, img: cands[i].img, duration: cands[i].duration * 1000, ytCand: cands[i] });
        done(out);
      });
    }
  }

  /* ---------- extensoes (estilo Revera/Melzo) ---------- */
  function extCard(id, name, author, version, desc, tags, on, extra) {
    return '<div class="extcard"><div class="ext-head"><div class="ext-icon" style="' + seedGrad(name) + '">♪</div>' +
      '<div class="ext-meta"><div class="ext-name">' + esc(name) + '</div>' +
      '<div class="ext-author">por ' + esc(author) + ' · <span class="badge">' + esc(version) + '</span></div></div>' +
      '<div class="toggle foc' + (on ? ' on' : '') + '" data-act="ext-toggle" data-id="' + id + '"><span></span></div></div>' +
      '<div class="ext-status">' + (on ? 'Ativa · Em execução' : 'Desativada') + (extra ? ' · ' + esc(extra) : '') + '</div>' +
      '<div class="ext-desc">' + esc(desc) + '</div><div class="tags">' + tags + '</div></div>';
  }
  function renderExt() {
    var e = ext(), s = sp();
    page.innerHTML = '<div class="greet">Extensões</div><div class="greet-sub">Fontes e integrações do Cafezeira</div><div class="extgrid">' +
      extCard('spotify', 'Spotify — Cafezeira Pro', 'cafezl', 'v1.0',
        'Suas playlists, curtidas e mais ouvidas do Spotify na TV. Login pelo celular com código/QR, sem digitar senha aqui. A reprodução busca a mesma música no YouTube (sem DRM), igual ao Melzo.',
        '<span>#spotify</span><span>#playlists</span><span>#biblioteca</span>', e.spotify,
        spConnected() ? 'conectado' + (s.user ? ' como ' + s.user : '') : 'não conectado') +
      extCard('yt', 'YouTube Music equivalente', 'cafezl', 'v1.0',
        'Toca o áudio equivalente do YouTube/YT Music via instâncias públicas Piped/Invidious, sem login e sem DRM. Se uma instância cair, tenta a próxima.',
        '<span>#youtube-music</span><span>#streaming</span>', e.yt, '') +
      extCard('radio', 'Rádio ao vivo', 'Radio Browser', 'v1.0',
        'Rádios do Brasil e do mundo em HTTPS, prateleiras por gênero e busca por nome.',
        '<span>#radio</span><span>#ao-vivo</span>', e.radio, '') +
      extCard('lyrics', 'Letras', 'LRCLIB', 'v1.0',
        'Letra da música tocando no painel do Tocando agora.',
        '<span>#letras</span>', e.lyrics, '') +
      '</div>' +
      (e.spotify ? '<div class="setrow foc" data-act="sp-setup"><div class="t">' +
        (spConnected() ? 'Conta Spotify conectada' : 'Conectar Spotify') + '</div><div class="s">' +
        (spConnected() ? 'Ver conta, reconectar ou desconectar' : 'Parear pelo celular com QR/código') + '</div></div>' : '');
    focusFirst('.toggle');
  }

  /* ---------- Spotify: pareamento ---------- */
  function renderSpSetup(msg) {
    stopPoll(); tab = 'ext'; renderTabs();
    backFn = function () { go('ext'); };
    var s = sp(), redirect = s.redirectUri || SP_DEFAULT_REDIRECT;
    var h = '<div class="greet">Spotify</div>';
    if (msg) h += '<div class="notice">' + esc(msg) + '</div>';
    if (spConnected()) {
      h += '<div class="about">Conectado' + (s.user ? ' como <b>' + esc(s.user) + '</b>' : '') +
        '.<br>Playlists e curtidas estão na Biblioteca e no Início. Tocar busca o equivalente no YouTube, sem DRM.</div>' +
        '<div class="setrow foc" data-act="sp-connect"><div class="t">Reconectar</div><div class="s">Novo pareamento pelo celular</div></div>' +
        '<div class="setrow foc" data-act="sp-disconnect"><div class="t">Desconectar</div><div class="s">Apaga os tokens salvos nesta TV</div></div>';
    } else {
      h += '<div class="about">Login sem digitar senha na TV: a TV mostra um <b>QR/código</b>, você autoriza no celular e ela conecta sozinha.<br><br>' +
        'Para isso o Cafezeira usa <b>seu app gratuito do Spotify</b> (o Spotify não libera login de TV para apps comuns):<br>' +
        '1. No celular/PC: <b>developer.spotify.com/dashboard</b> → Create app<br>' +
        '2. Redirect URI: <b>' + esc(redirect) + '</b><br>' +
        '3. Copie o <b>Client ID</b> e digite aqui uma vez (não é senha).</div>' +
        '<div class="setrow foc" data-act="sp-clientid"><span class="v">' + (s.clientId ? 'salvo ✓' : 'digitar') +
        '</span><div class="t">Client ID do seu app Spotify</div><div class="s">' + (s.clientId ? esc(s.clientId) : 'Só letras e números, uma vez só') + '</div></div>' +
        '<div class="setrow foc" data-act="sp-redirect"><div class="t">Redirect URI</div><div class="s">' + esc(redirect) + '</div></div>' +
        '<div class="setrow foc" data-act="sp-connect"><div class="t">Conectar pelo celular</div><div class="s">Mostra o QR/código de pareamento</div></div>';
    }
    h += '<div class="setrow foc" data-act="tab" data-id="ext"><div class="t">Voltar</div></div>';
    page.innerHTML = h; focusFirst('.setrow');
  }
  function spExchange(body, ok, fail) {
    xhr2('POST', 'https://accounts.spotify.com/api/token',
      { 'Content-Type': 'application/x-www-form-urlencoded' }, form(body),
      function (d) {
        spSave({ access: d.access_token, refresh: d.refresh_token || sp().refresh,
          expires: Date.now() + (d.expires_in || 3600) * 1000 });
        spApi('/me', function (me) {
          spSave({ user: me.display_name || me.id || '' });
          homeCache = null; ok();
        }, function () { ok(); });
      }, function (status, d) { fail(status, d); });
  }
  function spConnect() {
    var s = sp();
    if (!s.clientId) { renderSpSetup('Primeiro digite o Client ID do seu app Spotify.'); return; }
    page.innerHTML = '<div class="greet">Spotify</div><div class="loading">Pedindo código de pareamento…</div>';
    focusFirst('.tab.active');
    /* 1) device flow oficial (so funciona se o Spotify liberar p/ o app) */
    xhr2('POST', 'https://accounts.spotify.com/oauth2/device/authorize',
      { 'Content-Type': 'application/x-www-form-urlencoded' },
      form({ client_id: s.clientId, scope: SP_SCOPES }),
      function (d) {
        if (d && d.user_code && d.device_code) spDevicePair(d);
        else spPkcePair();
      },
      function () { spPkcePair(); });
  }
  function pairScreen(title, qrUrl, big, lines) {
    tab = 'ext'; renderTabs(); backFn = function () { stopPoll(); go('ext'); };
    page.innerHTML = '<div class="greet">' + esc(title) + '</div><div class="pair">' +
      '<div class="pair-qr">' + qrImg(qrUrl, 380) + '</div>' +
      '<div class="pair-info">' + (big ? '<div class="pair-code">' + esc(big) + '</div>' : '') + lines +
      '<div class="pair-wait">Aguardando autorização no celular…</div></div></div>' +
      '<div class="setrow foc" data-act="tab" data-id="ext"><div class="t">Cancelar</div></div>';
    focusFirst('.setrow');
  }
  function spDevicePair(d) {
    var uri = d.verification_uri_complete || d.verification_uri || 'https://spotify.com/pair';
    pairScreen('Parear Spotify', uri, d.user_code,
      '<p>1. Aponte a câmera do celular para o QR<br>ou abra <b>spotify.com/pair</b></p>' +
      '<p>2. Digite o código acima e autorize</p>');
    var interval = Math.max(3, d.interval || 5) * 1000, tries = 0;
    stopPoll();
    pollTimer = setInterval(function () {
      if (++tries > 60) { stopPoll(); renderSpSetup('Código expirou. Tente conectar de novo.'); return; }
      spExchange({ grant_type: 'urn:ietf:params:oauth:grant-type:device_code', device_code: d.device_code, client_id: sp().clientId },
        function () { stopPoll(); renderSpSetup('Conectado! Suas playlists já estão na Biblioteca.'); },
        function (status, err) {
          if (err && err.error && err.error !== 'authorization_pending' && err.error !== 'slow_down') {
            stopPoll(); spPkcePair();
          }
        });
    }, interval);
  }
  function spPkcePair() {
    var s = sp(), redirect = s.redirectUri || SP_DEFAULT_REDIRECT;
    var verifier = randStr(64);
    var topic = 'cafezeira-' + randStr(32).replace(/[^A-Za-z0-9]/g, 'x');
    spSave({ pkceVerifier: verifier, pkceTopic: topic });
    var authUrl = 'https://accounts.spotify.com/authorize?' + form({
      response_type: 'code', client_id: s.clientId, scope: SP_SCOPES,
      redirect_uri: redirect, state: topic,
      code_challenge_method: 'S256', code_challenge: b64url(sha256(verifier)) });
    pairScreen('Parear Spotify', authUrl, '',
      '<p>1. Aponte a câmera do celular para o QR</p>' +
      '<p>2. Faça login no Spotify <b>no celular</b> e autorize</p>' +
      '<p>3. A TV conecta sozinha quando voltar</p>' +
      '<p class="dim">Sem senha na TV. O código de autorização volta por um canal temporário e só vale com a chave guardada nesta TV (PKCE).</p>');
    var tries = 0;
    stopPoll();
    pollTimer = setInterval(function () {
      if (++tries > 100) { stopPoll(); renderSpSetup('Tempo esgotado. Tente conectar de novo.'); return; }
      xhr2('GET', 'https://ntfy.sh/' + topic + '/json?poll=1&since=10m', null, null,
        function (d, status, text) {
          var lines = String(text || '').split('\n'), i, code = null;
          for (i = 0; i < lines.length; i++) {
            if (!lines[i]) continue;
            try {
              var msg = JSON.parse(lines[i]);
              if (msg.event === 'message' && msg.message) {
                try { code = JSON.parse(msg.message).code || msg.message; } catch (e) { code = msg.message; }
              }
            } catch (e) {}
          }
          if (!code) return;
          stopPoll();
          spExchange({ grant_type: 'authorization_code', code: code, redirect_uri: redirect,
              client_id: sp().clientId, code_verifier: sp().pkceVerifier },
            function () { renderSpSetup('Conectado! Suas playlists já estão na Biblioteca.'); },
            function () { renderSpSetup('O Spotify recusou o código. Confira o Redirect URI no seu app e tente de novo.'); });
        }, function () {});
    }, 3000);
  }

  /* ---------- editor de texto (Client ID, URI, codigo manual) ---------- */
  function renderEditor(title, value, hint, onDone) {
    stopPoll(); editor = { title: title, value: value || '', hint: hint, onDone: onDone };
    backFn = function () { editor = null; renderSpSetup(); };
    drawEditor();
  }
  function drawEditor() {
    var chars = (editorLower ? 'abcdefghijklmnopqrstuvwxyz' : 'ABCDEFGHIJKLMNOPQRSTUVWXYZ') + '0123456789-._~:/?#@!$&()*+,;=%';
    var h = '<div class="greet">' + esc(editor.title) + '</div><div class="greet-sub">' + esc(editor.hint) + '</div>' +
      '<div id="search-box" class="wide-box">' + (editor.value ? esc(editor.value) : '<span class="ph">Digite…</span>') + '<span class="cursor">|</span></div><div id="kbd" class="kbd-wide">', i;
    for (i = 0; i < chars.length; i++) h += '<div class="key foc" data-act="ekey" data-k="' + esc(chars[i]) + '">' + esc(chars[i]) + '</div>';
    h += '<div class="key wide foc" data-act="ekey" data-k="CASE">' + (editorLower ? 'ABC' : 'abc') + '</div>' +
      '<div class="key wide foc" data-act="ekey" data-k="DEL">Apagar</div>' +
      '<div class="key wide foc" data-act="ekey" data-k="CLEAR">Limpar</div>' +
      '<div class="key wide foc" data-act="ekey" data-k="OK">Salvar</div></div>';
    page.innerHTML = h; focusFirst('.key');
  }

  /* ---------- tocando agora ---------- */
  function clockStr() { var d = new Date(); return (d.getHours() < 10 ? '0' : '') + d.getHours() + ':' + (d.getMinutes() < 10 ? '0' : '') + d.getMinutes(); }
  function renderNow() {
    var st = current || { name: 'Nada tocando', sub: 'Escolha uma música ou rádio', img: '' };
    var live = !st.duration;
    var h = '<div id="np"><div id="clock">' + clockStr() + (sleepMin ? ' · sono ' + sleepMin + ' min' : '') + '</div>' +
      '<div id="np-left">' + coverHtml(st, 'cover').replace('class="cover"', 'id="np-cover"') +
      '<div id="np-title">' + esc(st.name) + '</div><div id="np-artist">' + esc(st.sub || '') + '</div>' +
      (st.album ? '<div id="np-album">' + esc(st.album) + '</div>' : '') +
      '<div id="np-transport">' +
      '<div class="tbtn foc" data-act="prev">⏮</div>' +
      '<div class="tbtn main foc" data-act="toggle">' + (playing ? '❚❚' : '▶') + '</div>' +
      '<div class="tbtn foc" data-act="next">⏭</div>' +
      '<div class="tbtn foc" data-act="fav">' + (current && isFav(current) ? '♥' : '♡') + '</div></div>' +
      '<div id="np-seek"><div id="np-seek-fill"></div></div>' +
      '<div id="np-times"><span id="np-cur">' + (resolving ? 'Buscando equivalente…' : live ? 'AO VIVO' : '0:00') + '</span><span>' +
      (st.duration ? fmtDur(st.duration) : st.bitrate ? st.bitrate + ' kbps' : '') + '</span></div></div>' +
      '<div id="np-right"><div id="np-tools">' +
      '<div class="tool foc' + (panelMode === 'lyrics' ? ' on' : '') + '" data-act="panel" data-id="lyrics">Letras</div>' +
      '<div class="tool foc' + (panelMode === 'queue' ? ' on' : '') + '" data-act="panel" data-id="queue">Fila</div>' +
      '<div class="tool foc" data-act="sleep">Sono' + (sleepMin ? ' ' + sleepMin : '') + '</div>' +
      '<div class="tool foc" data-act="blackout">Tela preta</div></div>' +
      '<div id="np-panel">' + panelHtml() + '</div></div></div>';
    page.innerHTML = h; focusFirst('.tbtn.main'); updateSeek();
  }
  function panelHtml() {
    if (panelMode === 'queue') {
      if (!queue.length) return '<span class="dim">Fila vazia.</span>';
      var h = '', i;
      for (i = 0; i < queue.length; i++)
        h += '<div class="srow foc" data-act="playq" data-idx="' + i + '">' + (i === qIdx ? '▶ ' : '') + esc(queue[i].name) + '<small>' + esc(queue[i].sub || '') + '</small></div>';
      return h;
    }
    if (lyricsText) return esc(lyricsText).replace(/\n/g, '<br>');
    return '<span class="dim">Letras aparecem aqui quando encontradas (LRCLIB).</span>';
  }
  function updateSeek() {
    var fill = document.getElementById('np-seek-fill'), cur = document.getElementById('np-cur');
    if (!fill || !current || !current.duration) return;
    var pct = Math.min(100, audio.currentTime * 1000 / current.duration * 100);
    fill.style.width = pct + '%';
    if (cur && !resolving) cur.textContent = fmtDur(audio.currentTime * 1000);
  }
  setInterval(updateSeek, 1000);

  /* ---------- configuracoes / sobre ---------- */
  function renderSettings() {
    page.innerHTML = '<div class="greet">Configurações</div>' +
      '<div class="setrow foc" data-act="sleep"><span class="v">' + (sleepMin ? sleepMin + ' min' : 'Desligado') + '</span><div class="t">Timer de sono</div><div class="s">Pausa a música depois do tempo escolhido</div></div>' +
      '<div class="setrow foc" data-act="blackout"><div class="t">Tela preta</div><div class="s">Apaga a tela e continua tocando. Qualquer tecla acorda</div></div>' +
      '<div class="setrow foc" data-act="clear"><div class="t">Limpar favoritos e recentes</div><div class="s">Apaga a Biblioteca salva nesta TV (não desconecta o Spotify)</div></div>' +
      '<div class="setrow foc" data-act="about"><div class="t">Sobre o Cafezeira</div><div class="s">Versão, autoria e o que funciona nesta TV</div></div>';
    focusFirst('.setrow');
  }
  function renderAbout() {
    tab = 'settings'; renderTabs(); backFn = function () { go('settings'); };
    page.innerHTML = '<div class="greet">Sobre</div><div class="about">' +
      '<b>Cafezeira</b> v0.3.0 para Samsung Tizen TV<br>Autoria: <b>cafezl</b><br>Inspirado no Revera.<br><br>' +
      'Spotify: playlists, curtidas e mais ouvidas com login pelo celular (QR/código, sem senha na TV). ' +
      'Tocar busca a mesma música no YouTube/YT Music sem DRM (Piped/Invidious), igual ao Melzo — pode ocasionalmente pegar outra versão ou falhar se a instância cair.<br><br>' +
      'Também: rádio ao vivo, busca, letras, timer de sono e tela preta, tudo pelo controle.</div>' +
      '<div class="setrow foc" data-act="tab" data-id="settings"><div class="t">Voltar</div></div>';
    focusFirst('.setrow');
  }

  /* ---------- reproducao ---------- */
  function playItem(it, list, idx) {
    current = it; queue = list || [it]; qIdx = idx || 0; lyricsText = '';
    var r = recents().filter(function (x) { return keyOf(x) !== keyOf(it); });
    var saved = { kind: it.kind, name: it.name, sub: it.sub, artist: it.artist, img: it.img, url: it.url,
      spotifyId: it.spotifyId, videoId: it.videoId, duration: it.duration, album: it.album, bitrate: it.bitrate };
    r.unshift(saved); store('cafezeira_recents', r.slice(0, 12)); homeCache = null;
    fetchLyrics(it);
    if (it.kind === 'radio' || it.url) {
      resolving = false; audio.src = it.url; audio.play(); playing = true;
      updateMini(); go('now'); return;
    }
    if (!ext().yt) {
      resolving = false; playing = false; go('now');
      lyricsText = 'Extensão YouTube desativada: ative em Extensões para tocar faixas do Spotify.';
      renderNow(); return;
    }
    resolving = true; playing = false; updateMini(); go('now');
    var startResolve = function () {
      resolveTrack(it, function (res) {
        if (current !== it) return;
        resolving = false;
        if (!res) {
          lyricsText = 'Não achei um equivalente tocável agora (instância fora do ar ou bloqueio). Aperte ⏭ para a próxima.';
          if (tab === 'now') renderNow(); updateMini(); return;
        }
        it.videoId = res.videoId;
        audio.src = res.url; audio.play(); playing = true;
        if (tab === 'now') renderNow(); updateMini();
      });
    };
    if (it.ytCand) ytStream(it.ytCand, function (url) {
      if (current !== it) return;
      if (url) { resolving = false; audio.src = url; audio.play(); playing = true; if (tab === 'now') renderNow(); updateMini(); }
      else startResolve();
    }); else startResolve();
  }
  function toggle() {
    if (!current) { go('home'); return; }
    if (playing) { audio.pause(); playing = false; }
    else if (audio.src) { audio.play(); playing = true; }
    else { playItem(current, queue, qIdx); return; }
    if (tab === 'now') renderNow(); updateMini();
  }
  function step(d) {
    if (!queue.length) return;
    qIdx = (qIdx + d + queue.length) % queue.length;
    playItem(queue[qIdx], queue, qIdx);
  }
  function updateMini() {
    var m = document.getElementById('miniplayer');
    if (!current || tab === 'now') { m.className = 'hidden'; return; }
    m.className = '';
    document.getElementById('mini-cover').innerHTML = current.img ? '<img src="' + esc(current.img) + '" onerror="this.style.display=\'none\'">' : '♪';
    document.getElementById('mini-title').textContent = current.name;
    document.getElementById('mini-sub').textContent = current.sub || '';
    document.getElementById('mini-btn').textContent = playing ? '❚❚' : '▶';
  }
  function cycleSleep() {
    var opts = [0, 15, 30, 45, 60, 90], i = opts.indexOf(sleepMin);
    sleepMin = opts[(i + 1) % opts.length];
    if (sleepTimer) clearTimeout(sleepTimer);
    if (sleepMin) sleepTimer = setTimeout(function () { audio.pause(); playing = false; sleepMin = 0; if (tab === 'now') renderNow(); updateMini(); }, sleepMin * 60000);
    if (tab === 'now') renderNow(); else if (tab === 'settings') renderSettings();
  }

  /* ---------- acoes ---------- */
  function act(el) {
    var a = el.getAttribute('data-act'), id = el.getAttribute('data-id');
    if (a === 'tab') go(id);
    else if (a === 'play') { var l = lists[el.getAttribute('data-list')] || []; var i = +el.getAttribute('data-idx'); if (l[i]) playItem(l[i], l, i); }
    else if (a === 'open-playlist') { var l2 = lists[el.getAttribute('data-list')] || []; var j = +el.getAttribute('data-idx'); if (l2[j]) openPlaylist(l2[j]); }
    else if (a === 'playq') { var q = +el.getAttribute('data-idx'); if (queue[q]) playItem(queue[q], queue, q); }
    else if (a === 'toggle' || a === 'mini-toggle') toggle();
    else if (a === 'prev') step(-1);
    else if (a === 'next') step(1);
    else if (a === 'fav' && current) {
      var f = favs();
      if (isFav(current)) f = f.filter(function (x) { return keyOf(x) !== keyOf(current); });
      else f.unshift(current);
      store('cafezeira_favs', f); renderNow();
    }
    else if (a === 'panel') { panelMode = id; renderNow(); }
    else if (a === 'sleep') cycleSleep();
    else if (a === 'blackout') document.getElementById('blackout').className = '';
    else if (a === 'clear') { store('cafezeira_favs', []); store('cafezeira_recents', []); homeCache = null; renderSettings(); }
    else if (a === 'about') renderAbout();
    else if (a === 'mode') { searchMode = id; searchResults = []; renderSearch(); }
    else if (a === 'ext-toggle') { setExt(id, !ext()[id]); renderExt(); }
    else if (a === 'sp-setup') renderSpSetup();
    else if (a === 'sp-connect') spConnect();
    else if (a === 'sp-disconnect') { spSave({ access: null, refresh: null, expires: 0, user: '' }); homeCache = null; renderSpSetup('Desconectado.'); }
    else if (a === 'sp-clientid') renderEditor('Client ID', sp().clientId || '', 'Do seu app em developer.spotify.com/dashboard', function (v) {
      spSave({ clientId: v.replace(/\s/g, '') }); renderSpSetup('Client ID salvo. Agora conecte pelo celular.');
    });
    else if (a === 'sp-redirect') renderEditor('Redirect URI', sp().redirectUri || SP_DEFAULT_REDIRECT, 'Precisa ser igual ao cadastrado no seu app Spotify', function (v) {
      spSave({ redirectUri: v.replace(/\s/g, '') }); renderSpSetup('Redirect URI salvo.');
    });
    else if (a === 'ekey' && editor) {
      var ek = el.getAttribute('data-k');
      if (ek === 'DEL') editor.value = editor.value.slice(0, -1);
      else if (ek === 'CLEAR') editor.value = '';
      else if (ek === 'CASE') { editorLower = !editorLower; drawEditor(); return; }
      else if (ek === 'OK') { var cb = editor.onDone, val = editor.value; editor = null; cb(val); return; }
      else if (editor.value.length < 300) editor.value += ek;
      var box = document.getElementById('search-box');
      if (box) box.innerHTML = (editor.value ? esc(editor.value) : '<span class="ph">Digite…</span>') + '<span class="cursor">|</span>';
    }
    else if (a === 'key') {
      var k = el.getAttribute('data-k');
      if (k === 'DEL') searchText = searchText.slice(0, -1);
      else if (k === 'GO') { doSearch(); return; }
      else if (searchText.length < 40) searchText += k;
      var sbox = document.getElementById('search-box');
      if (sbox) sbox.innerHTML = (searchText ? esc(searchText) : '<span class="ph">Buscar…</span>') + '<span class="cursor">|</span>';
    }
  }
  document.addEventListener('keydown', function (e) {
    var bo = document.getElementById('blackout');
    if (bo.className !== 'hidden') { bo.className = 'hidden'; e.preventDefault(); return; }
    var k = e.keyCode;
    if (k === 37) move('left');
    else if (k === 39) move('right');
    else if (k === 38) move('up');
    else if (k === 40) move('down');
    else if (k === 13) { if (focused) act(focused); }
    else if (k === 10009 || k === 461 || k === 8) {
      if (backFn) { var fn = backFn; backFn = null; fn(); }
      else if (tab === 'now') go(fromTab);
      else if (tab !== 'home') go('home');
      else if (window.tizen && tizen.application) tizen.application.getCurrentApplication().exit();
    }
    else if (k === 415 || k === 19 || k === 10252) toggle();
    else if (k === 413) { audio.pause(); playing = false; if (tab === 'now') renderNow(); updateMini(); }
    else if (k === 417) step(1);
    else if (k === 412) step(-1);
    else return;
    e.preventDefault();
  });
  try {
    if (window.tizen && tizen.tvinputdevice) {
      var keys = ['MediaPlay', 'MediaPause', 'MediaStop', 'MediaFastForward', 'MediaRewind', 'MediaPlayPause'];
      for (var i = 0; i < keys.length; i++) tizen.tvinputdevice.registerKey(keys[i]);
    }
  } catch (e) {}
  audio.addEventListener('ended', function () { if (queue.length > 1) step(1); else { playing = false; if (tab === 'now') renderNow(); updateMini(); } });
  audio.addEventListener('error', function () {
    if (resolving || !current) return;
    playing = false;
    lyricsText = 'A fonte não respondeu agora. Aperte ⏭ para a próxima da fila.';
    if (tab === 'now') renderNow();
    updateMini();
  });
  go('home');
})();
