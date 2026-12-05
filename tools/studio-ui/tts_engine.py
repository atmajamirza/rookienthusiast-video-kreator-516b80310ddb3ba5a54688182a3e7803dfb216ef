import asyncio
import base64
import json
import os
import re
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
import zipfile
from pathlib import Path

# ————————————————————————————————————————————————————————————————
# Video Kreator Studio — Script Parser (.md/.txt/.docx) & Expressive TTS Engine
# Supports:
#   1. Gemini 2.5 Flash TTS (30 voices + ElevenLabs-style director expressions, Free Tier)
#   2. Expressive Edge Neural TTS (10 Indonesian/Malay personas + tag-driven prosody + broadcast EQ)
# ————————————————————————————————————————————————————————————————

EDGE_PERSONAS = {
    "pratama_edge": {"voice": "id-ID-ArdiNeural", "rate": -4, "pitch": -3, "warm": True},
    "ardi_dokumenter": {"voice": "id-ID-ArdiNeural", "rate": -7, "pitch": -5, "warm": True},
    "ardi_santai": {"voice": "id-ID-ArdiNeural", "rate": -2, "pitch": 0, "warm": True},
    "ardi_semangat": {"voice": "id-ID-ArdiNeural", "rate": 6, "pitch": 3, "warm": False},
    "ardi_khidmat": {"voice": "id-ID-ArdiNeural", "rate": -11, "pitch": -6, "warm": True},
    "gadis_halus": {"voice": "id-ID-GadisNeural", "rate": -5, "pitch": -2, "warm": True},
    "gadis_edukasi": {"voice": "id-ID-GadisNeural", "rate": 2, "pitch": 1, "warm": False},
    "gadis_dramatis": {"voice": "id-ID-GadisNeural", "rate": -9, "pitch": -4, "warm": True},
    "osman_pria": {"voice": "ms-MY-OsmanNeural", "rate": -4, "pitch": -2, "warm": True},
    "yasmin_wanita": {"voice": "ms-MY-YasminNeural", "rate": -3, "pitch": 0, "warm": False},
}

GEMINI_VOICE_MAP = {
    "pratama_gemini": ("Charon", "Gaya Pratama: narator pria Indonesia usia 30-an, suara bariton hangat, sangat ekspresif dan manusiawi seperti ElevenLabs. Gunakan dinamika emosi yang kaya: jeda dramatis alami, intonasi turun lembut pada bagian sedih/bisik, dan energi mantap saat momen klimaks/inspiratif."),
    "Charon": ("Charon", "Informatif, hangat, dan berwibawa untuk dokumenter sejarah."),
    "Orus": ("Orus", "Tegas, jernih, dan penuh keyakinan."),
    "Fenrir": ("Fenrir", "Antusias, bertenaga, dan hidup."),
    "Puck": ("Puck", "Ceria, komunikatif, dan santai."),
    "Alnilam": ("Alnilam", "Suara pria berat, dalam, dan mantap untuk epik sejarah."),
    "Enceladus": ("Enceladus", "Lembut, sedikit berdesah hangat, dan reflektif."),
    "Sadaltager": ("Sadaltager", "Bijaksana, tenang, dan terpelajar."),
    "Iapetus": ("Iapetus", "Artikulasi sangat jernih dan tegas."),
    "Schedar": ("Schedar", "Stabil, seimbang, cocok untuk penjelasan panjang."),
    "Gacrux": ("Gacrux", "Matang, tenang, dan berkarisma."),
    "Rasalgethi": ("Rasalgethi", "Deskriptif dan mengalir alami seperti pencerita."),
    "Umbriel": ("Umbriel", "Santai, akrab, dan nyaman didengar."),
    "Algenib": ("Algenib", "Bertekstur dalam dan dramatis."),
    "Algieba": ("Algieba", "Halus, elegan, dan mengalir mulus."),
    "Achird": ("Achird", "Ramah dan dekat dengan pendengar."),
    "Zubenelgenubi": ("Zubenelgenubi", "Kasual dan natural seperti podcast."),
    "Kore": ("Kore", "Suara wanita tegas, profesional, dan tajam."),
    "Aoede": ("Aoede", "Suara wanita ringan, ekspresif, dan hangat."),
    "Leda": ("Leda", "Suara wanita muda, segar, dan dinamis."),
    "Zephyr": ("Zephyr", "Suara wanita cerah dan bersemangat."),
    "Vindemiatrix": ("Vindemiatrix", "Suara wanita lembut, tenang, dan empatik."),
    "Sulafat": ("Sulafat", "Suara wanita hangat dan ramah."),
    "Achernar": ("Achernar", "Suara wanita halus dan jernih."),
    "Autonoe": ("Autonoe", "Suara wanita cerah dan percaya diri."),
    "Callirrhoe": ("Callirrhoe", "Suara wanita santai dan mengalir."),
    "Despina": ("Despina", "Suara wanita mulus dan elegan."),
    "Erinome": ("Erinome", "Suara wanita jernih untuk edukasi."),
    "Laomedeia": ("Laomedeia", "Suara wanita ceria dan energik."),
    "Pulcherrima": ("Pulcherrima", "Suara wanita penuh semangat ke depan."),
    "Sadachbia": ("Sadachbia", "Suara wanita hidup dan atraktif."),
}

EXPR_DELTAS = {
    "normal": {"rate": 0, "pitch": 0, "vol": 0},
    "dramatis": {"rate": -9, "pitch": -4, "vol": 1},
    "serius": {"rate": -7, "pitch": -4, "vol": 0},
    "hangat": {"rate": -3, "pitch": -1, "vol": 0},
    "semangat": {"rate": 7, "pitch": 4, "vol": 1.5},
    "bisik": {"rate": -13, "pitch": -2, "vol": -5.5},
    "pelan": {"rate": -14, "pitch": -2, "vol": -2},
}


def parse_script_file(file_path: str) -> str:
    p = Path(file_path)
    ext = p.suffix.lower()
    if ext == ".docx":
        with zipfile.ZipFile(p, "r") as z:
            xml_bytes = z.read("word/document.xml")
        root = ET.fromstring(xml_bytes)
        ns = {"w": "http://schemas.openxmlformats.org/wordprocessingml/2006/main"}
        paras = []
        for para in root.findall(".//w:p", ns):
            texts = [t.text for t in para.findall(".//w:t", ns) if t.text]
            line = "".join(texts).strip()
            if line:
                paras.append(line)
        return "\n\n".join(paras)

    raw = p.read_text(encoding="utf-8-sig", errors="replace")
    if ext == ".md":
        lines = []
        for line in raw.splitlines():
            s = line.strip()
            if not s or s.startswith("---") or s.startswith("```"):
                continue
            # Drop markdown metadata bullet headers if standard script header
            s = re.sub(r"^#{1,6}\s+", "", s)
            s = re.sub(r"\*\*(.+?)\*\*", r"\1", s)
            s = re.sub(r"\*(.+?)\*", r"\1", s)
            s = re.sub(r"`(.+?)`", r"\1", s)
            s = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", s)
            lines.append(s)
        return "\n".join(lines).strip()
    return raw.strip()


def probe_duration(path: Path) -> float:
    r = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", str(path)],
        capture_output=True, text=True, check=True,
    )
    return float(r.stdout.strip())


def split_chunks(text: str, max_chars: int = 1600) -> list[str]:
    paras = [p.strip() for p in re.split(r"\n+", text) if p.strip()]
    chunks, cur = [], ""
    for para in paras:
        if len(cur) + len(para) + 1 > max_chars and cur:
            chunks.append(cur.strip())
            cur = para
        else:
            cur = f"{cur}\n{para}".strip() if cur else para
    if cur:
        chunks.append(cur.strip())
    return chunks or [text]


def generate_gemini_tts(text: str, voice_id: str, style_prompt: str, tempo: float, api_key: str, out_mp3: Path, model_id: str = "gemini-3.8-flash-tts"):
    voice_name, default_style = GEMINI_VOICE_MAP.get(voice_id, ("Charon", "Narator dokumenter hangat dan ekspresif."))
    combined_style = style_prompt.strip() or default_style
    clean_model = re.sub(r"[^a-zA-Z0-9._-]", "", model_id.strip()) or "gemini-3.8-flash-tts"
    is_v3 = "3." in clean_model

    # Convert inline Indonesian tags into model-appropriate expressive tags
    prepared = text
    if is_v3:
        # Gemini 3.8 Flash TTS reads text verbatim and supports native angle-bracket vocal bursts
        prepared = re.sub(r"\[jeda\s*0?\.[1-7]\s*s?\]", " <short pause> ", prepared, flags=re.I)
        prepared = re.sub(r"\[jeda\s*[0-9.]+\s*s?\]", " <long pause> ", prepared, flags=re.I)
        prepared = re.sub(r"\[hela napas\]", " <sigh> ", prepared, flags=re.I)
        prepared = re.sub(r"\[bisik\]", " <whisper> ", prepared, flags=re.I)
        prepared = re.sub(r"\[(dramatis|semangat|hangat|serius|pelan|normal)\]", " ", prepared, flags=re.I)
    else:
        prepared = re.sub(r"\[jeda\s*([0-9.]+)\s*s?\]", r"... (jeda \1 detik) ...", prepared, flags=re.I)
        prepared = re.sub(r"\[hela napas\]", "(tarik dan hembuskan napas pelan dengan alami) ", prepared, flags=re.I)
        prepared = re.sub(r"\[bisik\]", "(berbisik pelan dan intim) ", prepared, flags=re.I)
        prepared = re.sub(r"\[dramatis\]", "(dengan nada dramatis dan penuh bobot) ", prepared, flags=re.I)
        prepared = re.sub(r"\[semangat\]", "(dengan intonasi bersemangat dan penuh energi) ", prepared, flags=re.I)
        prepared = re.sub(r"\[hangat\]", "(dengan nada hangat dan ramah) ", prepared, flags=re.I)
        prepared = re.sub(r"\[serius\]", "(dengan nada serius dan tegas) ", prepared, flags=re.I)
        prepared = re.sub(r"\[pelan\]", "(dengan tempo melambat dan lembut) ", prepared, flags=re.I)
        prepared = re.sub(r"\[normal\]", "", prepared, flags=re.I)

    chunks = split_chunks(prepared, max_chars=2200)
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{clean_model}:generateContent?key={api_key}"

    with tempfile.TemporaryDirectory() as td:
        td_path = Path(td)
        wav_parts = []
        sil_wav = td_path / "sil_035.wav"
        subprocess.run(
            ["ffmpeg", "-y", "-f", "lavfi", "-i", "anullsrc=r=24000:cl=mono", "-t", "0.35", str(sil_wav)],
            capture_output=True, check=True,
        )

        for idx, chunk in enumerate(chunks):
            if idx > 0:
                # Polite pacing for Free Tier RPM limits on multi-chunk scripts
                time.sleep(8)

            if is_v3:
                payload = {
                    "systemInstruction": {
                        "parts": [{"text": f"Indonesian documentary narrator voice style: {combined_style}"}]
                    },
                    "contents": [{"parts": [{"text": chunk}]}],
                    "generationConfig": {
                        "responseModalities": ["AUDIO"],
                        "speechConfig": {
                            "voiceConfig": {
                                "prebuiltVoiceConfig": {"voiceName": voice_name}
                            }
                        },
                    },
                }
            else:
                director_prompt = (
                    f"Bacakan naskah bahasa Indonesia berikut dengan kualitas narator profesional setara studio. "
                    f"Arahan karakter & ekspresi: {combined_style}. "
                    f"Ikuti setiap petunjuk dalam tanda kurung sebagai ekspresi vokal/jeda (JANGAN dibacakan kata petunjuknya):\n\n{chunk}"
                )
                payload = {
                    "contents": [{"parts": [{"text": director_prompt}]}],
                    "generationConfig": {
                        "responseModalities": ["AUDIO"],
                        "speechConfig": {
                            "voiceConfig": {
                                "prebuiltVoiceConfig": {"voiceName": voice_name}
                            }
                        },
                    },
                }

            body = None
            last_err = None
            for attempt in range(5):
                req = urllib.request.Request(
                    url,
                    data=json.dumps(payload).encode("utf-8"),
                    headers={"Content-Type": "application/json"},
                    method="POST",
                )
                try:
                    with urllib.request.urlopen(req, timeout=180) as resp:
                        body = json.loads(resp.read().decode("utf-8"))
                    break
                except urllib.error.HTTPError as e:
                    err_txt = e.read().decode("utf-8", errors="replace")
                    last_err = f"Gemini TTS HTTP {e.code}: {err_txt[:400]}"
                    if e.code in (429, 503, 500) and attempt < 4:
                        retry_hdr = e.headers.get("Retry-After")
                        wait_s = int(retry_hdr) if (retry_hdr and retry_hdr.isdigit()) else (22 + attempt * 15)
                        time.sleep(min(70, max(10, wait_s)))
                        continue
                    raise RuntimeError(last_err) from e
            if body is None:
                raise RuntimeError(last_err or "Gemini TTS gagal setelah beberapa kali percobaan.")

            parts = body.get("candidates", [{}])[0].get("content", {}).get("parts", [])
            inline = None
            for pt in parts:
                if "inlineData" in pt:
                    inline = pt["inlineData"]
                    break
            if not inline or not inline.get("data"):
                raise RuntimeError("Gemini TTS tidak mengembalikan data audio.")

            audio_bytes = base64.b64decode(inline["data"])
            mime = str(inline.get("mimeType", "")).lower()
            part_wav = td_path / f"part_{idx:02d}.wav"
            if "wav" in mime or audio_bytes[:4] == b"RIFF" or "mpeg" in mime or "mp3" in mime or "ogg" in mime:
                raw_bin = td_path / f"part_{idx:02d}.bin"
                raw_bin.write_bytes(audio_bytes)
                subprocess.run(
                    ["ffmpeg", "-y", "-i", str(raw_bin), "-ar", "24000", "-ac", "1", str(part_wav)],
                    capture_output=True, check=True,
                )
            else:
                raw_pcm = td_path / f"part_{idx:02d}.pcm"
                raw_pcm.write_bytes(audio_bytes)
                subprocess.run(
                    ["ffmpeg", "-y", "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", str(raw_pcm), str(part_wav)],
                    capture_output=True, check=True,
                )
            if idx > 0:
                wav_parts.append(sil_wav)
            wav_parts.append(part_wav)

        concat_txt = td_path / "concat.txt"
        concat_txt.write_text("\n".join(f"file '{w.as_posix()}'" for w in wav_parts), encoding="utf-8")

        af_chain = []
        if abs(tempo - 1.0) > 0.01:
            af_chain.append(f"atempo={min(1.5, max(0.75, tempo)):.2f}")
        af_chain.append("highpass=f=60,loudnorm=I=-16:TP=-1.5:LRA=11")
        out_mp3.parent.mkdir(parents=True, exist_ok=True)
        subprocess.run(
            ["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", str(concat_txt), "-af", ",".join(af_chain), "-c:a", "libmp3lame", "-b:a", "192k", str(out_mp3)],
            capture_output=True, check=True,
        )


def parse_expression_segments(text: str) -> list[dict]:
    """Split text by inline expression tags into timed pause & styled speech segments."""
    tag_re = re.compile(r"\[(jeda\s*[0-9.]+\s*s?|hela napas|bisik|dramatis|semangat|hangat|serius|pelan|normal)\]", re.I)
    segments = []
    cur_expr = "normal"
    pos = 0
    for m in tag_re.finditer(text):
        before = text[pos:m.start()].strip()
        if before:
            segments.append({"type": "speech", "text": before, "expr": cur_expr})
        tag = m.group(1).strip().lower()
        if tag.startswith("jeda"):
            num = re.search(r"([0-9.]+)", tag)
            sec = float(num.group(1)) if num else 0.8
            segments.append({"type": "pause", "sec": min(4.0, max(0.15, sec))})
        elif tag == "hela napas":
            segments.append({"type": "pause", "sec": 0.65})
            cur_expr = "pelan"
        else:
            cur_expr = tag if tag in EXPR_DELTAS else "normal"
        pos = m.end()
    tail = text[pos:].strip()
    if tail:
        segments.append({"type": "speech", "text": tail, "expr": cur_expr})
    return segments or [{"type": "speech", "text": text.strip(), "expr": "normal"}]


async def generate_edge_tts_async(text: str, voice_id: str, tempo: float, pitch_offset: int, out_mp3: Path):
    import edge_tts

    persona = EDGE_PERSONAS.get(voice_id, EDGE_PERSONAS["pratama_edge"])
    base_voice = persona["voice"]
    base_rate = persona["rate"] + round((tempo - 1.0) * 80)
    base_pitch = persona["pitch"] + pitch_offset

    # Split paragraphs into segments while inserting natural 0.45s paragraph pauses
    raw_paras = [p.strip() for p in re.split(r"\n+", text) if p.strip()]
    all_segs = []
    for pi, para in enumerate(raw_paras):
        if pi > 0:
            all_segs.append({"type": "pause", "sec": 0.42})
        all_segs.extend(parse_expression_segments(para))

    with tempfile.TemporaryDirectory() as td:
        td_path = Path(td)
        wav_files = []
        sem = asyncio.Semaphore(5)

        async def synth_seg(idx: int, seg: dict):
            part_wav = td_path / f"seg_{idx:04d}.wav"
            if seg["type"] == "pause":
                subprocess.run(
                    ["ffmpeg", "-y", "-f", "lavfi", "-i", "anullsrc=r=24000:cl=mono", "-t", f"{seg['sec']:.2f}", str(part_wav)],
                    capture_output=True, check=True,
                )
                return idx, part_wav

            delta = EXPR_DELTAS.get(seg["expr"], EXPR_DELTAS["normal"])
            r_val = max(-40, min(40, base_rate + delta["rate"]))
            p_val = max(-25, min(25, base_pitch + delta["pitch"]))
            rate_str = f"{r_val:+d}%"
            pitch_str = f"{p_val:+d}Hz"
            raw_mp3 = td_path / f"seg_{idx:04d}.mp3"

            async with sem:
                comm = edge_tts.Communicate(seg["text"], base_voice, rate=rate_str, pitch=pitch_str)
                await comm.save(str(raw_mp3))

            vol_db = delta["vol"]
            af = f"volume={vol_db}dB" if abs(vol_db) > 0.1 else "anull"
            subprocess.run(
                ["ffmpeg", "-y", "-i", str(raw_mp3), "-ar", "24000", "-ac", "1", "-af", af, str(part_wav)],
                capture_output=True, check=True,
            )
            return idx, part_wav

        results = await asyncio.gather(*(synth_seg(i, s) for i, s in enumerate(all_segs)))
        results.sort(key=lambda x: x[0])
        wav_files = [p for _, p in results]

        concat_txt = td_path / "concat.txt"
        concat_txt.write_text("\n".join(f"file '{w.as_posix()}'" for w in wav_files), encoding="utf-8")

        # Studio broadcast EQ mastering for richer, warmer documentary sound
        master_af = (
            "highpass=f=65,equalizer=f=180:width_type=o:width=1.2:g=2.8,"
            "equalizer=f=3200:width_type=o:width=1.5:g=1.6,"
            "acompressor=threshold=-20dB:ratio=2.5:attack=10:release=120,"
            "loudnorm=I=-16:TP=-1.5:LRA=11"
            if persona.get("warm")
            else "highpass=f=65,loudnorm=I=-16:TP=-1.5:LRA=11"
        )
        out_mp3.parent.mkdir(parents=True, exist_ok=True)
        subprocess.run(
            ["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", str(concat_txt), "-af", master_af, "-c:a", "libmp3lame", "-b:a", "192k", str(out_mp3)],
            capture_output=True, check=True,
        )


def main():
    if len(sys.argv) < 2:
        print(json.dumps({"ok": False, "error": "Missing command"}))
        sys.exit(1)
    cmd = sys.argv[1]
    try:
        if cmd == "parse":
            text = parse_script_file(sys.argv[2])
            words = len([w for w in text.split() if w.strip()])
            print(json.dumps({"ok": True, "text": text, "words": words}, ensure_ascii=False))
            return

        if cmd == "generate":
            cfg = json.loads(Path(sys.argv[2]).read_text(encoding="utf-8-sig"))
            engine = cfg.get("engine", "edge")
            text = str(cfg.get("text", "")).strip()
            if not text:
                raise ValueError("Teks naskah tidak boleh kosong.")
            voice = str(cfg.get("voice", "pratama_edge"))
            style = str(cfg.get("style", ""))
            tempo = float(cfg.get("tempo", 1.0))
            pitch = int(cfg.get("pitch", 0))
            out_mp3 = Path(cfg["outPath"])

            if engine == "gemini":
                api_key = str(cfg.get("apiKey") or os.environ.get("GEMINI_API_KEY") or "").strip()
                if not api_key:
                    raise ValueError("API Key Google AI Studio (Free Tier) belum diisi. Dapatkan gratis di aistudio.google.com lalu masukkan di kolom API Key.")
                model_id = str(cfg.get("geminiModel") or "gemini-2.5-flash-preview-tts")
                generate_gemini_tts(text, voice, style, tempo, api_key, out_mp3, model_id=model_id)
            else:
                asyncio.run(generate_edge_tts_async(text, voice, tempo, pitch, out_mp3))

            dur = round(probe_duration(out_mp3), 2)
            print(json.dumps({"ok": True, "duration": dur, "sizeBytes": out_mp3.stat().st_size}, ensure_ascii=False))
            return

        raise ValueError(f"Unknown command: {cmd}")
    except Exception as exc:
        print(json.dumps({"ok": False, "error": str(exc)}, ensure_ascii=False))
        sys.exit(1)


if __name__ == "__main__":
    main()
