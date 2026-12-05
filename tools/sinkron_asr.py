"""Sinkronkan waktu kata subtitle ke suara yang benar-benar diucapkan (pakai pengenal suara offline).

Kenapa: align.py menebak dari jeda diam saja. Pada suara Gemini (banyak jeda di tengah kalimat)
subtitle bisa mendahului suara sampai 1,3 dtk. Alat ini mendengarkan tiap potongan bicara
dengan Whisper (sherpa-onnx, offline), mencocokkan kata naskah ke potongan, lalu menyebar
waktu kata di dalam potongan menurut jumlah suku kata.

Pasang sekali (cloud Claude atau PC):
  pip install sherpa-onnx numpy
  unduh & ekstrak model (dari GitHub release, bisa diakses dari cloud Claude):
  https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-small.tar.bz2

Pakai:
  python tools/sinkron_asr.py <audio.wav> <words_lama.json> <words_baru.json> [folder_model]
  - words_lama.json: hasil words.py (urutan kata & nomor kalimat dipakai, waktunya diganti)
  - Mencetak tabel potongan (naskah | yang terdengar) → baca baris yang tidak cocok!
    TTS kadang melewatkan kata (Short 2: "kayu" tidak diucapkan) → hapus/ubah kata itu di json.
  - Mencetak laporan kecepatan potongan subtitle (tanda <-- = tampil < 0,6 dtk / > 20 huruf/dtk).
"""
import json, re, sys, subprocess, difflib
import numpy as np

AUDIO, W_IN, W_OUT = sys.argv[1:4]
MODEL = sys.argv[4] if len(sys.argv) > 4 else 'sherpa-onnx-whisper-small'
SR = 16000

# 1. potongan bicara dari silencedetect
log = subprocess.run(['ffmpeg', '-hide_banner', '-i', AUDIO, '-af', 'silencedetect=noise=-32dB:d=0.1', '-f', 'null', '-'],
                     capture_output=True, text=True).stderr
st = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', log)]
en = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', log)]
dur = float(subprocess.run(['ffprobe', '-v', 'quiet', '-show_entries', 'format=duration', '-of', 'csv=p=0', AUDIO],
                           capture_output=True, text=True).stdout)
segs, prev = [], 0.0
for i, s in enumerate(st):
    if s - prev > 0.05:
        segs.append([prev, s])
    prev = en[i] if i < len(en) else dur
if dur - prev > 0.1:
    segs.append([prev, dur])
# gabung potongan yang jedanya < 0,15 dtk (pecahan kata)
m = [segs[0]]
for s in segs[1:]:
    if s[0] - m[-1][1] < 0.15:
        m[-1][1] = s[1]
    else:
        m.append(s)
segs = m

# 2. dengarkan tiap potongan
import sherpa_onnx
d = f'{MODEL}/small-' if 'small' in MODEL else f'{MODEL}/'
rec = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=d + 'encoder.int8.onnx', decoder=d + 'decoder.int8.onnx',
                                                tokens=d + 'tokens.txt', language='id', task='transcribe', num_threads=4)
for sg in segs:
    raw = subprocess.run(['ffmpeg', '-v', 'quiet', '-ss', str(max(0, sg[0] - 0.05)), '-to', str(sg[1] + 0.05), '-i', AUDIO,
                          '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout
    s = rec.create_stream()
    s.accept_waveform(SR, np.frombuffer(raw, np.int16).astype(np.float32) / 32768)
    rec.decode_stream(s)
    sg.append(s.result.text.strip())

# 3. cocokkan kata naskah ke potongan (DP, kemiripan huruf)
SATUAN = {'0': 'nol', '1': 'satu', '2': 'dua', '3': 'tiga', '4': 'empat', '5': 'lima', '6': 'enam', '7': 'tujuh', '8': 'delapan', '9': 'sembilan'}
def terbilang(n):
    n = int(n)
    if n < 10: return SATUAN[str(n)]
    if n == 10: return 'sepuluh'
    if n == 11: return 'sebelas'
    if n < 20: return SATUAN[str(n % 10)] + ' belas'
    if n < 100: return SATUAN[str(n // 10)] + ' puluh' + ('' if n % 10 == 0 else ' ' + terbilang(n % 10))
    if n < 200: return 'seratus' + ('' if n == 100 else ' ' + terbilang(n - 100))
    if n < 1000: return SATUAN[str(n // 100)] + ' ratus' + ('' if n % 100 == 0 else ' ' + terbilang(n % 100))
    if n < 2000: return 'seribu' + ('' if n == 1000 else ' ' + terbilang(n - 1000))
    return terbilang(n // 1000) + ' ribu' + ('' if n % 1000 == 0 else ' ' + terbilang(n % 1000))
def norm(t):
    t = re.sub(r'\d+', lambda x: terbilang(x.group()), t)
    return re.sub(r'[^a-z]', '', t.lower())

W = json.load(open(W_IN, encoding='utf-8'))
S = [norm(s[2]) for s in segs]
Wn = [norm(w['w']) for w in W]
N, M, INF = len(W), len(segs), 1e9
cost = [[INF] * (N + 1) for _ in range(M + 1)]
back = [[0] * (N + 1) for _ in range(M + 1)]
cost[0][0] = 0
for j in range(M):
    for i in range(N + 1):
        if cost[j][i] >= INF: continue
        for k in range(i, min(N, i + 12) + 1):  # k == i: potongan tanpa kata naskah (napas/bunyi)
            txt = ''.join(Wn[i:k])
            r = difflib.SequenceMatcher(None, txt, S[j]).ratio() if txt else 0
            v = cost[j][i] + (1 - r) * (len(txt) + len(S[j]))
            if v < cost[j + 1][k]:
                cost[j + 1][k], back[j + 1][k] = v, i
k, parts = N, []
for j in range(M, 0, -1):
    i = back[j][k]; parts.append((j - 1, i, k)); k = i
parts.reverse()

def syl(w): return max(1, len(re.findall(r'[aiueo]+', w.lower())))
print('POTONGAN  (naskah | terdengar)')
for j, i, k in parts:
    s, e, t = segs[j]
    ws = W[i:k]
    if ws:
        tot = sum(syl(w['w']) for w in ws); x = s
        for w in ws:
            dd = (e - s) * syl(w['w']) / tot
            w['s'], w['e'] = round(x, 3), round(x + dd, 3); x += dd
    naskah = ' '.join(w['w'] for w in ws)
    r = difflib.SequenceMatcher(None, norm(naskah), norm(t)).ratio()
    print(f"{s:6.2f}-{e:6.2f} {'  ' if r > 0.7 else '??'} {naskah:45s} | {t}")
json.dump(W, open(W_OUT, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

# 4. laporan kecepatan subtitle (logika sama dengan src/components/Subtitles.tsx gaya karaoke)
def chunkify(words, maxw=4, maxc=22):
    out, cur = [], []
    for i, w in enumerate(words):
        if cur and i and words[i - 1]['sent'] != w['sent']: out.append(cur); cur = []
        if len(cur) >= maxw or (cur and len(' '.join(x['w'] for x in cur)) + len(w['w']) + 1 > maxc): out.append(cur); cur = []
        cur.append(w)
        if re.search(r'[,.…]$', w['w']): out.append(cur); cur = []
    if cur: out.append(cur)
    for i in range(len(out) - 1, 0, -1):
        c, p = out[i], out[i - 1]
        if len(c) == 1 and c[0]['e'] - c[0]['s'] < 0.6 and p[0]['sent'] == c[0]['sent'] and c[0]['s'] - p[-1]['e'] < 0.2 \
                and len(' '.join(x['w'] for x in p + c)) <= maxc + 6:
            out[i - 1:i + 1] = [p + c]
    return out
print('\nSUBTITLE  (mulai, lama tampil, huruf/dtk)')
ch = chunkify(W)
for i, c in enumerate(ch):
    s, e = c[0]['s'], c[-1]['e']
    nxt = ch[i + 1][0]['s'] if i + 1 < len(ch) else e + 0.35
    tampil = min(nxt, e + 0.35) - s
    txt = ' '.join(x['w'] for x in c)
    print(f"{s:6.2f} {tampil:4.2f}s {len(txt) / tampil:5.1f}/s {'<--' if tampil < 0.6 or len(txt) / tampil > 20 else '   '} {txt}")
