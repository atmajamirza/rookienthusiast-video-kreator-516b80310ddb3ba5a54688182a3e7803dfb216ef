import re, json, subprocess, sys, os
# Pakai: python3 tools/align.py <audio> <out.json> [kalimat.txt]  (kalimat.txt: satu kalimat per baris; tanpa itu = kalimat pilot)
audio = sys.argv[1]
sents = [
 "Pagi itu, penduduk Konstantinopel melihat sesuatu yang mustahil.",
 "Kapal-kapal Ottoman… sudah ada di dalam pelabuhan mereka.",
 "Padahal pintu masuknya ditutup rantai besi raksasa.",
 "Tak ada kapal yang bisa lewat.",
 "Dua hari sebelumnya, armada Ottoman gagal menghentikan empat kapal bantuan.",
 "Sultannya baru dua puluh satu tahun.",
 "Namanya Mehmed.",
 "Kalau tak bisa lewat laut… lewat darat.",
 "Ia membangun jalan kayu di balik bukit Galata.",
 "Panjangnya sekitar satu setengah kilometer.",
 "Menanjak curam.",
 "Balok-baloknya dilumuri lemak.",
 "Kapal diletakkan di atas dudukan kayu, lalu ditarik dengan tali, kerekan, dan tenaga manusia.",
 "Menurut sejarawan Kritovulos, layarnya dikembangkan.",
 "Para pendayung duduk di bangku… dan mendayung di atas tanah.",
 "Dalam satu malam, sekitar tujuh puluh kapal turun ke pelabuhan.",
 "Rantai itu masih utuh.",
 "Tapi… sudah tidak berguna.",
 "Pembela kota kini harus menjaga tembok yang lebih panjang… dengan pasukan yang sama.",
 "Tiga puluh tujuh hari kemudian, Konstantinopel jatuh.",
 "Kadang, tembok terkuat tidak dikalahkan dengan kekuatan… tapi dengan ide.",
]
if len(sys.argv) > 3:
    sents = [l.strip() for l in open(sys.argv[3], encoding="utf-8") if l.strip()]
out = subprocess.run(["ffmpeg","-v","info","-i",audio,"-af","silencedetect=noise=-35dB:d=0.18","-f","null","-"],capture_output=True,text=True).stderr
st=[float(x) for x in re.findall(r"silence_start: ([0-9.]+)",out)]
en=[float(x) for x in re.findall(r"silence_end: ([0-9.]+)",out)]
dur=float(re.search(r"Duration: (\d+):(\d+):([0-9.]+)",out).group(3))+60*int(re.search(r"Duration: (\d+):(\d+)",out).group(2))
segs=[]; prev=0.0
for s,e in zip(st,en):
    if s-prev>0.05: segs.append((prev,s))
    prev=e
if dur-prev>0.05: segs.append((prev,dur))
syl=lambda t: len(re.findall(r"[aiueoAIUEO]+",t))
S=[syl(x) for x in sents]
speech=sum(b-a for a,b in segs)
rate=sum(S)/speech
INF=1e18; n=len(sents); m=len(segs)
dp=[[INF]*(m+1) for _ in range(n+1)]; bk=[[0]*(m+1) for _ in range(n+1)]
dp[0][0]=0
for i in range(1,n+1):
    for j in range(1,m+1):
        for k in range(i-1,j):
            if dp[i-1][k]>=INF: continue
            act=sum(b-a for a,b in segs[k:j]); exp=S[i-1]/rate
            c=dp[i-1][k]+(act-exp)**2/exp
            if c<dp[i][j]: dp[i][j]=c; bk[i][j]=k
j=m; res=[]
for i in range(n,0,-1):
    k=bk[i][j]; res.append((i-1,k,j)); j=k
res.reverse()
timings=[]
for i,k,j in res:
    a=segs[k][0]; b=segs[j-1][1]
    timings.append({"id":i+1,"text":sents[i],"start":round(a,2),"end":round(b,2),"segments":[[round(x,2),round(y,2)] for x,y in segs[k:j]]})
    print(f"{i+1:2d} {a:6.2f}-{b:6.2f} ({b-a:4.2f}s, exp {S[i]/rate:4.2f}) segs={j-k}  {sents[i][:60]}")
json.dump({"audio":"audio/"+os.path.basename(audio),"duration":round(dur,2),"sentences":timings},open(sys.argv[2],"w"),indent=1,ensure_ascii=False)
print("rate syl/s",round(rate,2),"duration",dur)
