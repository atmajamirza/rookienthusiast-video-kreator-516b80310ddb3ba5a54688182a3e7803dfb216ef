# DESIGN.md — Video Kreator Studio (Antigravity MCP App)

## 1. Design Direction & Rationale
**Video Kreator Studio** is a native Antigravity MCP App (`aux_pane` side pane + `global` full-page view) built for the *Panji Sejarah* video production workflow (`video-kreator` + `gflow`).

- **Aesthetic:** Editorial production console — clean, calm, tactile, and immediately scannable in a narrow Antigravity side pane (`360px–560px`) as well as wide global full-page view (`960px+`).
- **Host-First Theming:** Inherits Antigravity host CSS variables (`--color-background-*`, `--color-text-*`, `--color-border-*`, `--font-sans`) via `@modelcontextprotocol/ext-apps` (`applyHostStyleVariables` + `applyDocumentTheme`) so it blends seamlessly in both Dark and Light IDE themes.
- **Brand Accent:** Warm burnished brass / documentary gold (`--vk-gold: #c9972c` / `#e0b34c` on dark) inspired by the *Panji Sejarah* visual palette (`src/theme.ts`), paired with crisp neutral slate surfaces. **Zero purple accents.**

## 2. Design Tokens
```css
:root {
  /* Host-bound semantic surfaces (with dark-mode fallbacks) */
  --bg-canvas: var(--color-background-primary, #141518);
  --bg-card: var(--color-background-secondary, #1c1e24);
  --bg-elevated: var(--color-background-tertiary, #252830);
  --text-main: var(--color-text-primary, #eceef2);
  --text-muted: var(--color-text-secondary, #9aa0ad);
  --text-subtle: var(--color-text-tertiary, #6e7585);
  --border-subtle: var(--color-border-primary, rgba(255, 255, 255, 0.1));
  --border-strong: var(--color-border-secondary, rgba(255, 255, 255, 0.18));

  /* Brand & status tokens */
  --vk-gold: #d4a438;
  --vk-gold-hover: #e5b84b;
  --vk-gold-soft: rgba(212, 164, 56, 0.14);
  --vk-gold-ink: #171308;
  --vk-success: var(--color-text-success, #38b87c);
  --vk-danger: var(--color-text-danger, #e05a5a);
  --vk-warning: var(--color-text-warning, #e0a038);

  /* Typography */
  --font-ui: var(--font-sans, system-ui, -apple-system, 'Segoe UI', sans-serif);
  --font-mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;

  /* Spacing & radii */
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 14px;
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
}
```

## 3. Information Architecture (Single-Scroll Production Deck)
Designed to work smoothly both in narrow `aux_pane` (vertical stack) and wide `global` view (max-width `880px` centered):

1. **Compact Header Bar**
   - Title: **Video Kreator Studio** + live pill badge showing active `gflow` account & credit balance (e.g., `mirza-at-aja · 988 kredit`), clickable to jump to the account panel.
2. **Section 1 — Input VO (Narasi Audio)**
   - Segmented mode switch:
     - **Generate Otomatis (Edge TTS)** — voice selector (`id-ID-ArdiNeural`, `id-ID-GadisNeural`), tempo (`1.0x`, `1.12x`, `1.20x`).
     - **File Audio (Upload / Pilih)** — dropzone to upload `.mp3`/`.wav`/`.m4a` (saved directly into `public/audio/`), plus quick-pick list of existing audio files in `public/audio/`.
3. **Section 2 — Input Aset (Referensi & Media)**
   - Drag-and-drop / file picker for images (`.png`, `.jpg`, `.webp`) and video clips (`.mp4`), saved directly into `assets/ui-uploads/`.
   - Toggle chips for existing channel assets from `assets/flow/` (style master, Al-Fatih, Janissary, Konstantinus XI, Orban, lokasi 1453, dll.) with instant selection badges.
4. **Section 3 — Kotak Prompt & Pengaturan Video**
   - Compact inline controls:
     - **Format:** `Short 9:16 (1080×1920)` | `Long 16:9 (1920×1080)`
     - **Durasi Target:** `60 detik` | `90 detik` | `5 menit` | `10 menit` | custom
     - **Strategi Visual:** `Hybrid (Hemat Kredit)` | `Full Ilustrasi` | `Dominan Klip Flow`
   - Main **Kotak Prompt** (`<textarea>`) with clear placeholder and optional checkbox *"Ikuti penuh pakem Panji Sejarah (`CLAUDE.md`)"* (checked by default).
   - **Primary Action Footer (Sticky / Prominent):**
     - Primary gold CTA: **Kirim ke Chat Aktif** (`app.sendMessage`)
     - Secondary outlined CTA: **Buat Sesi Chat Baru** (`app.sendMessage` with `_meta["com.google.antigravity/message"].target = "new"`, or `ConversationService/CreateConversation` fallback in global view)
     - Subtle feedback toast confirming delivery + session ID.
5. **Section 4 — Manajemen Akun Google Flow (`gflow`)**
   - Always visible at the bottom of the UI (matching the user's exact specification):
     - **Active Account & Credits Banner:** active profile name, Google email, live credit balance, and **Cek Kredit** (`gflow credits user`) refresh button.
     - **Tambah / Login Akun Baru:** prominent button running `gflow auth login --browser chrome` with live status indicator while Chrome sign-in completes.
     - **Daftar Profil Tersimpan (`gflow auth list`):** card/row per profile showing `Default` badge, profile name, Google email, session status (`present` / `missing`), and one-click actions:
       - **Pakai** (`gflow auth use <name>`)
       - **Logout** (`gflow auth logout --profile <name> --yes` with inline two-step confirm so accidental deletion is impossible)

## 4. Interaction & Safety Guardrails
- No external CDN scripts/styles (strict MCP App CSP: everything bundled into one self-contained HTML file).
- File uploads encoded as base64 in-app and persisted via an app-only server tool (`save_media_file`) with filename sanitization and strict workspace-boundary validation (only writes inside `public/audio/` or `assets/ui-uploads/`).
- Two-step confirmation on `gflow auth logout` because deleting a saved session is irreversible.
- Capability-aware send buttons: checks `app.getHostCapabilities()?.message`; if opened in `global` view where `app.sendMessage` is unavailable, uses the server-side `create_chat_session` tool (`ConversationService/CreateConversation`) or offers one-click copy.
