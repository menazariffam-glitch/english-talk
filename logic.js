/* English Talk - matching logic (no DOM). Shared by the app and the tests. */
(function (root) {
  function norm(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[^a-z0-9' ]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }
  function toks(s) {
    var n = norm(s);
    return n ? n.split(' ') : [];
  }
  function editDist(a, b) {
    var n = a.length, m = b.length, i, j, t;
    var prev = new Array(m + 1), cur = new Array(m + 1);
    for (j = 0; j <= m; j++) prev[j] = j;
    for (i = 1; i <= n; i++) {
      cur[0] = i;
      for (j = 1; j <= m; j++) {
        var cost = a[i - 1] === b[j - 1] ? 0 : 1;
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
      }
      t = prev; prev = cur; cur = t;
    }
    return prev[m];
  }
  function similar(heard, target) {
    var h = toks(heard), t = toks(target);
    if (!h.length || !t.length) return 0;
    var nh = norm(heard), nt = norm(target);
    if (nh === nt) return 1;
    if (nt.length > 3 && nh.indexOf(nt) >= 0) return 1;
    var d = editDist(h, t);
    return 1 - d / Math.max(h.length, t.length);
  }
  function bestScore(heard, accepts) {
    var best = 0, target = (accepts && accepts[0]) || '';
    (accepts || []).forEach(function (a) {
      var s = similar(heard, a);
      if (s > best) { best = s; target = a; }
    });
    return { score: best, target: target };
  }
  var STOP = {};
  ('a an the is are am was were be been i you he she it we they my your his her its our their ' +
   'to of in on at for with and or but do does did not no yes please me him them this that ' +
   'these those there here so very just would like want').split(' ').forEach(function (w) { STOP[w] = 1; });

  function missingWords(heard, target) {
    var a = toks(heard), b = toks(target);
    var n = a.length, m = b.length, i, j;
    var dp = [], r;
    for (i = 0; i <= n; i++) { r = new Array(m + 1); for (j = 0; j <= m; j++) r[j] = 0; dp.push(r); }
    for (i = 1; i <= n; i++) for (j = 1; j <= m; j++) {
      dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
    }
    var matched = new Array(m);
    for (j = 0; j < m; j++) matched[j] = false;
    i = n; j = m;
    while (i > 0 && j > 0) {
      if (a[i - 1] === b[j - 1]) { matched[j - 1] = true; i--; j--; }
      else if (dp[i - 1][j] >= dp[i][j - 1]) i--; else j--;
    }
    var out = [];
    for (j = 0; j < m; j++) {
      if (!matched[j] && !STOP[b[j]] && out.indexOf(b[j]) < 0) out.push(b[j]);
    }
    return out;
  }

  var api = { norm: norm, toks: toks, editDist: editDist, similar: similar, bestScore: bestScore, missingWords: missingWords, PASS: 0.66 };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.ETL = api;
})(typeof window !== 'undefined' ? window : globalThis);
