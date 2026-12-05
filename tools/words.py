"""Perkirakan waktu per kata dari timings.json (kalimat + segmen bicara).

Kata dibagi ke segmen bicara kalimatnya secara proporsional menurut jumlah suku kata,
melompati jeda antar segmen. Hasil cukup akurat untuk subtitle (±0,1–0,2 dtk).
Kalau nanti VO dibuat lewat API ElevenLabs "with-timestamps", ganti dengan waktu asli.

Pakai: python3 tools/words.py src/videos/<slug>.timings.json src/videos/<slug>.words.json
"""
import json, re, sys

src, dst = sys.argv[1], sys.argv[2]
data = json.load(open(src, encoding="utf-8"))
syl = lambda w: max(1, len(re.findall(r"[aiueoAIUEO]+", w)))
out = []


def place(words, segs):
    """Bagi kata ke segmen: kelompok antar-tanda baca dipasangkan ke segmen (DP), lalu proporsional dalam segmen."""
    groups, cur = [], []
    for w in words:
        cur.append(w)
        if re.search(r"[,.…]$", w):
            groups.append(cur); cur = []
    if cur:
        groups.append(cur)
    G, S = len(groups), len(segs)
    gs = [sum(syl(w) for w in g) for g in groups]
    rate = sum(gs) / sum(b - a for a, b in segs)
    INF = 1e18
    # dp[i][j]: i kelompok pertama memakai j segmen pertama (tiap segmen >=1 kelompok, kelompok utuh)
    dp = [[INF] * (S + 1) for _ in range(G + 1)]; bk = [[0] * (S + 1) for _ in range(G + 1)]
    dp[0][0] = 0
    for j in range(1, S + 1):
        a, b = segs[j - 1]
        for i in range(1, G + 1):
            for k in range(0, i):
                if dp[k][j - 1] >= INF:
                    continue
                exp = sum(gs[k:i]) / rate
                c = dp[k][j - 1] + (b - a - exp) ** 2
                if c < dp[i][j]:
                    dp[i][j] = c; bk[i][j] = k
    res = []
    if G >= S and dp[G][S] < INF:
        i = G
        for j in range(S, 0, -1):
            k = bk[i][j]; res.append((segs[j - 1], [w for g in groups[k:i] for w in g])); i = k
        res.reverse()
    else:
        res = [((segs[0][0], segs[-1][1]), words)]
    for (a, b), ws in res:
        wts = [syl(w) for w in ws]; tot = sum(wts); t = a
        for w, wt in zip(ws, wts):
            d = (b - a) * wt / tot
            out.append({"w": w, "s": round(t, 3), "e": round(t + d, 3)})
            t += d


for s in data["sentences"]:
    words = [w for w in s["text"].replace("…", "… ").split() if w.strip()]
    n0 = len(out)
    place(words, s["segments"])
    for x in out[n0:]:
        x["sent"] = s["id"]
json.dump(out, open(dst, "w", encoding="utf-8"), ensure_ascii=False, indent=0)
print(len(out), "kata")
