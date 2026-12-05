import {execFile} from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {promisify} from 'node:util';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WORKSPACE_ROOT = path.resolve(__dirname, '..', '..');
const HTML_PATH = path.join(__dirname, 'index.html');
const TTS_SCRIPT = path.join(__dirname, 'tts_engine.py');
const ENV_LOCAL_PATH = path.join(WORKSPACE_ROOT, '.env.local');
const PORT = Number(process.env.VK_UI_PORT || 4173);
const GFLOW_BIN = process.env.VK_GFLOW_BIN || 'C:\\Users\\MSI\\.local\\bin\\gflow.exe';

const AUDIO_EXTS = new Set(['.mp3', '.wav', '.m4a', '.ogg', '.flac', '.aac']);
const ASSET_EXTS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.mp4', '.mov', '.webm']);
const SCRIPT_EXTS = new Set(['.md', '.txt', '.docx']);

function loadLocalEnvKey(keyName) {
  if (process.env[keyName]) return process.env[keyName];
  if (!fs.existsSync(ENV_LOCAL_PATH)) return '';
  const lines = fs.readFileSync(ENV_LOCAL_PATH, 'utf-8').splitlines
    ? []
    : fs.readFileSync(ENV_LOCAL_PATH, 'utf-8').split(/\r?\n/);
  for (const line of lines) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (m && m[1] === keyName) {
      return m[2].replace(/^['"]|['"]$/g, '').trim();
    }
  }
  return '';
}

function saveLocalEnvKey(keyName, value) {
  const clean = String(value || '').trim();
  const lines = fs.existsSync(ENV_LOCAL_PATH)
    ? fs.readFileSync(ENV_LOCAL_PATH, 'utf-8').split(/\r?\n/).filter((l) => l.trim() && !l.trim().startsWith(`${keyName}=`))
    : [];
  if (clean) lines.push(`${keyName}=${clean}`);
  fs.writeFileSync(ENV_LOCAL_PATH, lines.join('\n') + (lines.length ? '\n' : ''), 'utf-8');
}

function maskKey(k) {
  if (!k) return '';
  if (k.length <= 10) return '••••';
  return `${k.slice(0, 6)}…${k.slice(-4)}`;
}

function listFilesRecursive(dir, allowedExts, maxDepth = 3, depth = 0) {
  if (!fs.existsSync(dir) || depth > maxDepth) return [];
  const entries = fs.readdirSync(dir, {withFileTypes: true});
  const out = [];
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      out.push(...listFilesRecursive(full, allowedExts, maxDepth, depth + 1));
    } else if (e.isFile()) {
      const ext = path.extname(e.name).toLowerCase();
      if (allowedExts.has(ext)) {
        const stat = fs.statSync(full);
        const rel = path.relative(WORKSPACE_ROOT, full).replace(/\\/g, '/');
        out.push({
          name: e.name,
          relPath: rel,
          absPath: full,
          ext: ext.slice(1),
          sizeBytes: stat.size,
          kind: ['.mp4', '.mov', '.webm'].includes(ext) ? 'video' : AUDIO_EXTS.has(ext) ? 'audio' : 'image',
        });
      }
    }
  }
  return out;
}

function sanitizeFileName(rawName, fallbackExt = '.bin') {
  const base = path.basename(String(rawName || 'file')).replace(/[^a-zA-Z0-9._-]/g, '_');
  if (!base || base === '.' || base === '..') return `upload_${Date.now()}${fallbackExt}`;
  return base;
}

function ensureInside(baseDir, targetPath) {
  const resolvedBase = path.resolve(baseDir);
  const resolvedTarget = path.resolve(targetPath);
  if (!resolvedTarget.startsWith(resolvedBase + path.sep) && resolvedTarget !== resolvedBase) {
    throw new Error('Path traversal blocked');
  }
  return resolvedTarget;
}

function cleanChildEnv() {
  const env = {...process.env};
  for (const k of Object.keys(env)) {
    if (/^(CHROME_|ELECTRON_|VSCODE_|NODE_OPTIONS)/i.test(k)) {
      delete env[k];
    }
  }
  return env;
}

async function runGflow(args, timeoutMs = 45000) {
  const {stdout, stderr} = await execFileAsync(GFLOW_BIN, args, {
    timeout: timeoutMs,
    maxBuffer: 4 * 1024 * 1024,
    windowsHide: false,
    env: cleanChildEnv(),
  });
  return {stdout: stdout.trim(), stderr: stderr.trim()};
}

async function getAuthProfiles() {
  try {
    const {stdout} = await runGflow(['auth', 'list', '--json'], 20000);
    const parsed = JSON.parse(stdout || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function callAgyConversation(method, bodyObj) {
  const lsAddr = process.env.ANTIGRAVITY_LS_ADDRESS;
  const csrf = process.env.ANTIGRAVITY_CSRF_TOKEN;
  if (!lsAddr || !csrf) {
    throw new Error(
      'Server UI dijalankan di luar sesi Antigravity (ANTIGRAVITY_LS_ADDRESS tidak tersedia). Gunakan tombol Salin Prompt atau jalankan dari Antigravity.',
    );
  }
  const res = await fetch(`http://${lsAddr}/product.v1.ConversationService/${method}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Connect-Protocol-Version': '1',
      'x-antigravity-csrf-token': csrf,
    },
    body: JSON.stringify(bodyObj),
  });
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`Antigravity API error (${res.status}): ${txt}`);
  }
  return res.json();
}

async function listRecentStudioSessions() {
  if (!process.env.ANTIGRAVITY_LS_ADDRESS || !process.env.ANTIGRAVITY_CSRF_TOKEN) return [];
  try {
    const data = await callAgyConversation('ListConversations', {
      pageSize: 8,
      tags: ['video-kreator'],
      includeArchived: false,
    });
    return (data?.conversations || []).map((c) => ({
      id: c.id,
      title: c.annotations?.title || c.state?.summary || 'Video Kreator Session',
      runState: c.state?.runState || 'RUN_STATE_IDLE',
      updateTime: c.state?.updateTime || c.metadata?.createTime || '',
    }));
  } catch {
    return [];
  }
}

function getWorkspaceSnapshot() {
  const geminiKey = loadLocalEnvKey('GEMINI_API_KEY');
  const pratamaExists = fs.existsSync(path.join(WORKSPACE_ROOT, 'assets', 'voices', 'pratama.mp3'));
  return {
    workspaceRoot: WORKSPACE_ROOT,
    audioFiles: listFilesRecursive(path.join(WORKSPACE_ROOT, 'public', 'audio'), AUDIO_EXTS, 2),
    uploadedAssets: listFilesRecursive(path.join(WORKSPACE_ROOT, 'assets', 'ui-uploads'), ASSET_EXTS, 2),
    flowAssets: listFilesRecursive(path.join(WORKSPACE_ROOT, 'assets', 'flow'), ASSET_EXTS, 3),
    scriptFiles: listFilesRecursive(path.join(WORKSPACE_ROOT, 'naskah'), SCRIPT_EXTS, 2),
    pratamaRefUrl: pratamaExists ? '/media/assets/voices/pratama.mp3' : null,
    hasGeminiKey: Boolean(geminiKey),
    maskedGeminiKey: maskKey(geminiKey),
    agyConnected: Boolean(process.env.ANTIGRAVITY_LS_ADDRESS && process.env.ANTIGRAVITY_CSRF_TOKEN),
    agyProjectId: process.env.ANTIGRAVITY_PROJECT_ID || null,
  };
}

function readJsonBody(req, maxBytes = 50 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(new Error('Ukuran request melebihi batas 50 MB'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf-8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('JSON tidak valid'));
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://127.0.0.1:${PORT}`);
  const pathname = url.pathname;

  try {
    if (req.method === 'GET' && (pathname === '/' || pathname === '/index.html')) {
      const html = fs.readFileSync(HTML_PATH, 'utf-8');
      res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store'});
      res.end(html);
      return;
    }

    // Stream audio files from public/audio or assets/voices for inline preview & download
    if (req.method === 'GET' && pathname.startsWith('/media/')) {
      const rel = decodeURIComponent(pathname.slice('/media/'.length));
      if (!rel.startsWith('public/audio/') && !rel.startsWith('assets/voices/')) {
        sendJson(res, 403, {ok: false, error: 'Akses media dibatasi ke public/audio dan assets/voices'});
        return;
      }
      const target = ensureInside(WORKSPACE_ROOT, path.join(WORKSPACE_ROOT, rel));
      if (!fs.existsSync(target)) {
        sendJson(res, 404, {ok: false, error: 'File audio tidak ditemukan'});
        return;
      }
      const ext = path.extname(target).toLowerCase();
      const mime = ext === '.wav' ? 'audio/wav' : ext === '.m4a' ? 'audio/mp4' : ext === '.ogg' ? 'audio/ogg' : 'audio/mpeg';
      const stat = fs.statSync(target);
      const headers = {
        'Content-Type': mime,
        'Content-Length': stat.size,
        'Accept-Ranges': 'bytes',
        'Cache-Control': 'no-store',
      };
      if (url.searchParams.get('download') === '1') {
        headers['Content-Disposition'] = `attachment; filename="${path.basename(target)}"`;
      }
      res.writeHead(200, headers);
      fs.createReadStream(target).pipe(res);
      return;
    }

    if (req.method === 'GET' && pathname === '/api/state') {
      const [profiles, sessions] = await Promise.all([getAuthProfiles(), listRecentStudioSessions()]);
      sendJson(res, 200, {ok: true, ...getWorkspaceSnapshot(), profiles, sessions});
      return;
    }

    // Parse uploaded or workspace .md / .txt / .docx script file
    if (req.method === 'POST' && pathname === '/api/script/parse') {
      const body = await readJsonBody(req);
      let filePathToParse = '';
      let tmpFile = '';
      let fileName = '';

      if (body.relPath) {
        const rel = String(body.relPath);
        filePathToParse = ensureInside(path.join(WORKSPACE_ROOT, 'naskah'), path.join(WORKSPACE_ROOT, rel));
        fileName = path.basename(filePathToParse);
      } else {
        fileName = sanitizeFileName(body.fileName, '.txt');
        const ext = path.extname(fileName).toLowerCase();
        if (!SCRIPT_EXTS.has(ext)) {
          sendJson(res, 400, {ok: false, error: `Format naskah harus .md, .txt, atau .docx (bukan ${ext})`});
          return;
        }
        const b64 = String(body.base64Data || '').replace(/^data:[^;]+;base64,/, '');
        const buf = Buffer.from(b64, 'base64');
        tmpFile = path.join(os.tmpdir(), `vk_script_${Date.now()}_${fileName}`);
        fs.writeFileSync(tmpFile, buf);
        filePathToParse = tmpFile;
      }

      try {
        const {stdout} = await execFileAsync('python', [TTS_SCRIPT, 'parse', filePathToParse], {
          timeout: 20000,
          maxBuffer: 8 * 1024 * 1024,
        });
        const parsed = JSON.parse(stdout.trim());
        sendJson(res, parsed.ok ? 200 : 400, {...parsed, fileName});
      } finally {
        if (tmpFile && fs.existsSync(tmpFile)) fs.unlinkSync(tmpFile);
      }
      return;
    }

    // Save optional Google AI Studio Free-Tier API key locally in .env.local
    if (req.method === 'POST' && pathname === '/api/tts/save-key') {
      const body = await readJsonBody(req);
      const apiKey = String(body.apiKey || '').trim();
      saveLocalEnvKey('GEMINI_API_KEY', apiKey);
      sendJson(res, 200, {
        ok: true,
        hasGeminiKey: Boolean(apiKey),
        maskedGeminiKey: maskKey(apiKey),
      });
      return;
    }

    // Generate expressive VO audio (.mp3) into public/audio/ and return playable URL
    if (req.method === 'POST' && pathname === '/api/tts/generate') {
      const body = await readJsonBody(req);
      const text = String(body.text || '').trim();
      if (!text) {
        sendJson(res, 400, {ok: false, error: 'Isi naskah VO terlebih dahulu.'});
        return;
      }
      const engine = body.engine === 'gemini' ? 'gemini' : 'edge';
      const geminiModel = String(body.geminiModel || 'gemini-3.8-flash-tts').trim();
      const voice = String(body.voice || (engine === 'gemini' ? 'pratama_gemini' : 'pratama_edge'));
      const style = String(body.style || '');
      const tempo = Number(body.tempo || 1.0);
      const pitch = Number(body.pitch || 0);
      const rawOutName = String(body.outputName || '').trim() || `vo_${voice}_${Date.now()}`;
      const baseSlug = sanitizeFileName(rawOutName.replace(/\.mp3$/i, ''), '') + '.mp3';
      const audioDir = path.join(WORKSPACE_ROOT, 'public', 'audio');
      fs.mkdirSync(audioDir, {recursive: true});
      const outPath = ensureInside(audioDir, path.join(audioDir, baseSlug));

      const apiKey = String(body.apiKey || '').trim() || loadLocalEnvKey('GEMINI_API_KEY');
      const cfgPath = path.join(os.tmpdir(), `vk_tts_cfg_${Date.now()}.json`);
      fs.writeFileSync(
        cfgPath,
        JSON.stringify({engine, geminiModel, text, voice, style, tempo, pitch, apiKey, outPath}, null, 2),
        'utf-8',
      );

      try {
        const cmdBin = engine === 'edge' ? 'uv' : 'python';
        const cmdArgs =
          engine === 'edge'
            ? ['run', '--with', 'edge-tts', 'python', TTS_SCRIPT, 'generate', cfgPath]
            : [TTS_SCRIPT, 'generate', cfgPath];
        const {stdout} = await execFileAsync(cmdBin, cmdArgs, {
          timeout: 900000,
          maxBuffer: 8 * 1024 * 1024,
          env: cleanChildEnv(),
        });
        const lines = stdout.trim().split(/\r?\n/).filter(Boolean);
        const result = JSON.parse(lines[lines.length - 1]);
        if (!result.ok) {
          sendJson(res, 400, result);
          return;
        }
        const relPath = `public/audio/${baseSlug}`;
        sendJson(res, 200, {
          ok: true,
          generated: {
            name: baseSlug,
            relPath,
            duration: result.duration,
            sizeBytes: result.sizeBytes,
            url: `/media/${relPath}?t=${Date.now()}`,
            downloadUrl: `/media/${relPath}?download=1`,
          },
          ...getWorkspaceSnapshot(),
        });
      } catch (err) {
        let msg = err?.stdout || err?.stderr || err?.message || String(err);
        try {
          const lastLine = String(err?.stdout || '').trim().split(/\r?\n/).pop();
          const parsed = JSON.parse(lastLine || '{}');
          if (parsed.error) msg = parsed.error;
        } catch {
          // keep msg
        }
        sendJson(res, 500, {ok: false, error: msg});
      } finally {
        if (fs.existsSync(cfgPath)) fs.unlinkSync(cfgPath);
      }
      return;
    }

    if (req.method === 'POST' && pathname === '/api/assets/delete') {
      const body = await readJsonBody(req);
      const rel = String(body.relPath || '').replace(/\\/g, '/').trim();
      if (!rel.startsWith('assets/ui-uploads/') && !rel.startsWith('assets/flow/')) {
        sendJson(res, 403, {ok: false, error: 'Hanya file di dalam assets/ui-uploads/ atau assets/flow/ yang boleh dihapus'});
        return;
      }
      const target = ensureInside(path.join(WORKSPACE_ROOT, 'assets'), path.join(WORKSPACE_ROOT, rel));
      const ext = path.extname(target).toLowerCase();
      if (!ASSET_EXTS.has(ext)) {
        sendJson(res, 400, {ok: false, error: 'Hanya file aset gambar/video yang boleh dihapus'});
        return;
      }
      if (fs.existsSync(target)) {
        fs.unlinkSync(target);
      }
      sendJson(res, 200, {ok: true, deleted: rel, ...getWorkspaceSnapshot()});
      return;
    }

    if (req.method === 'POST' && pathname === '/api/assets/delete-all') {
      const body = await readJsonBody(req);
      const scope = String(body.scope || 'uploads');
      const dirs = [];
      if (scope === 'uploads' || scope === 'all') dirs.push(path.join(WORKSPACE_ROOT, 'assets', 'ui-uploads'));
      if (scope === 'flow' || scope === 'all') dirs.push(path.join(WORKSPACE_ROOT, 'assets', 'flow'));
      if (dirs.length === 0) {
        sendJson(res, 400, {ok: false, error: 'Scope hapus tidak valid'});
        return;
      }
      let deletedCount = 0;
      for (const dir of dirs) {
        const files = listFilesRecursive(dir, ASSET_EXTS, 3);
        for (const f of files) {
          if (fs.existsSync(f.absPath)) {
            fs.unlinkSync(f.absPath);
            deletedCount++;
          }
        }
      }
      sendJson(res, 200, {ok: true, deletedCount, ...getWorkspaceSnapshot()});
      return;
    }

    if (req.method === 'POST' && pathname === '/api/upload') {
      const body = await readJsonBody(req);
      const category = body.category === 'vo' ? 'vo' : 'asset';
      const targetDir =
        category === 'vo'
          ? path.join(WORKSPACE_ROOT, 'public', 'audio')
          : path.join(WORKSPACE_ROOT, 'assets', 'ui-uploads');
      fs.mkdirSync(targetDir, {recursive: true});

      const safeName = sanitizeFileName(body.fileName, category === 'vo' ? '.mp3' : '.png');
      const ext = path.extname(safeName).toLowerCase();
      if (category === 'vo' && !AUDIO_EXTS.has(ext)) {
        sendJson(res, 400, {ok: false, error: `Format audio tidak didukung (${ext})`});
        return;
      }
      if (category === 'asset' && !ASSET_EXTS.has(ext)) {
        sendJson(res, 400, {ok: false, error: `Format aset tidak didukung (${ext})`});
        return;
      }

      const b64 = String(body.base64Data || '').replace(/^data:[^;]+;base64,/, '');
      const buf = Buffer.from(b64, 'base64');
      if (buf.length === 0) {
        sendJson(res, 400, {ok: false, error: 'File kosong'});
        return;
      }

      const outPath = ensureInside(targetDir, path.join(targetDir, safeName));
      fs.writeFileSync(outPath, buf);
      const relPath = path.relative(WORKSPACE_ROOT, outPath).replace(/\\/g, '/');
      sendJson(res, 200, {
        ok: true,
        saved: {
          name: safeName,
          relPath,
          absPath: outPath,
          sizeBytes: buf.length,
          kind: category === 'vo' ? 'audio' : ['.mp4', '.mov', '.webm'].includes(ext) ? 'video' : 'image',
        },
        ...getWorkspaceSnapshot(),
      });
      return;
    }

    if (req.method === 'GET' && pathname === '/api/gflow/auth/list') {
      const profiles = await getAuthProfiles();
      sendJson(res, 200, {ok: true, profiles});
      return;
    }

    if (req.method === 'POST' && pathname === '/api/gflow/auth/login') {
      const body = await readJsonBody(req);
      const existing = await getAuthProfiles();
      let profName = String(body.profile || '')
        .trim()
        .replace(/[^a-zA-Z0-9_-]/g, '');
      if (!profName && existing.length > 0) {
        const names = new Set(existing.map((p) => p.name));
        let idx = existing.length + 1;
        while (names.has(`akun-${idx}`)) idx++;
        profName = `akun-${idx}`;
      }

      const gflowArgs = ['auth', 'login', '--browser', 'chrome'];
      if (profName) gflowArgs.push('--profile', profName);

      const innerCmd = `Remove-Item Env:CHROME_CRASHPAD_PIPE_NAME -ErrorAction SilentlyContinue; & '${GFLOW_BIN}' ${gflowArgs.map((a) => `'${a}'`).join(' ')}; $rc = $LASTEXITCODE; if ($rc -ne 0) { Write-Host ''; Write-Host 'Login selesai dengan error. Tekan Enter untuk menutup...'; Read-Host }; exit $rc`;
      const b64Cmd = Buffer.from(innerCmd, 'utf16le').toString('base64');
      await execFileAsync(
        'powershell.exe',
        [
          '-NoProfile',
          '-Command',
          `$p = Start-Process -FilePath 'powershell.exe' -WindowStyle Normal -ArgumentList '-NoProfile','-EncodedCommand','${b64Cmd}' -PassThru -Wait; exit $p.ExitCode`,
        ],
        {timeout: 360000, maxBuffer: 4 * 1024 * 1024, env: cleanChildEnv()},
      );

      if (profName) {
        try {
          await runGflow(['auth', 'use', profName], 20000);
        } catch {
          // ignore
        }
      }
      const profiles = await getAuthProfiles();
      sendJson(res, 200, {ok: true, profiles, profile: profName || null});
      return;
    }

    if (req.method === 'POST' && pathname === '/api/gflow/auth/use') {
      const body = await readJsonBody(req);
      const profile = String(body.profile || '').trim();
      if (!profile) {
        sendJson(res, 400, {ok: false, error: 'Nama profil wajib diisi'});
        return;
      }
      const {stdout, stderr} = await runGflow(['auth', 'use', profile], 20000);
      const profiles = await getAuthProfiles();
      sendJson(res, 200, {ok: true, profiles, output: stdout || stderr});
      return;
    }

    if (req.method === 'POST' && pathname === '/api/gflow/auth/logout') {
      const body = await readJsonBody(req);
      const profile = String(body.profile || '').trim();
      if (!profile) {
        sendJson(res, 400, {ok: false, error: 'Nama profil wajib diisi'});
        return;
      }
      const {stdout, stderr} = await runGflow(['auth', 'logout', '--profile', profile, '--yes'], 20000);
      const profiles = await getAuthProfiles();
      sendJson(res, 200, {ok: true, profiles, output: stdout || stderr});
      return;
    }

    if (req.method === 'GET' && pathname === '/api/gflow/credits') {
      const profile = url.searchParams.get('profile');
      const cliArgs = ['credits', 'user', '--json'];
      if (profile && profile.trim()) cliArgs.push('--profile', profile.trim());
      const {stdout} = await runGflow(cliArgs, 90000);
      const credit = JSON.parse(stdout || '{}');
      sendJson(res, 200, {ok: true, credit});
      return;
    }

    if (req.method === 'POST' && pathname === '/api/agy/send') {
      const body = await readJsonBody(req);
      const promptText = String(body.promptText || '').trim();
      if (!promptText) {
        sendJson(res, 400, {ok: false, error: 'Prompt tidak boleh kosong'});
        return;
      }
      const payload = {
        title: String(body.title || 'Video Kreator Studio').slice(0, 80),
        model: String(body.model || 'pro'),
        tags: ['video-kreator'],
        prompt: [{text: promptText}],
      };
      if (process.env.ANTIGRAVITY_PROJECT_ID) {
        payload.projectId = process.env.ANTIGRAVITY_PROJECT_ID;
      }
      const created = await callAgyConversation('CreateConversation', payload);
      const sessions = await listRecentStudioSessions();
      sendJson(res, 200, {
        ok: true,
        conversationId: created?.conversation?.id || null,
        sessions,
      });
      return;
    }

    sendJson(res, 404, {ok: false, error: 'Endpoint tidak ditemukan'});
  } catch (err) {
    sendJson(res, 500, {ok: false, error: err?.stderr || err?.message || String(err)});
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Video Kreator Studio UI berjalan di http://localhost:${PORT}`);
  console.log(`Workspace: ${WORKSPACE_ROOT}`);
  console.log(`Antigravity IDE Session API: ${process.env.ANTIGRAVITY_LS_ADDRESS ? 'TERHUBUNG' : 'OFFLINE (mode salin manual)'}`);
});
