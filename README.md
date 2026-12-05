# video-kreator

Proyek video channel Sejarah Penaklukan & Pahlawan Islam, dibangun dengan [Remotion](https://www.remotion.dev) (React).

## Instal (sekali saja)
Buka PowerShell di folder ini:
```powershell
npm install
```
Saat render pertama kali, Remotion akan mengunduh Chrome Headless Shell (±100 MB) secara otomatis.

## Preview
```powershell
npm run studio
```
Browser terbuka di `http://localhost:3000`. Pilih komposisi di kiri, geser timeline untuk mengecek frame.

## Render
```powershell
npm run render:kapal        # out/kapal-di-atas-bukit.mp4 (pilot, 9:16, 66 detik)
npm run render:demo-short   # out/demo-short.mp4 (9:16, 15 detik)
npm run render:demo-long    # out/demo-long.mp4  (16:9, 12 detik)
npm run benchmark           # cari pengaturan concurrency tercepat
```
Render video lain: `npx remotion render <IdKomposisi> out/<nama>.mp4`

## Tips laptop
- Colok charger, mode daya Windows **Best performance**.
- Tutup MuMuPlayer / emulator / aplikasi berat saat render.
- Concurrency diatur otomatis maksimal 6 di `remotion.config.ts`; ubah sesuai hasil `npm run benchmark`.

## Lisensi
- Remotion: gratis untuk individu & tim ≤3 orang (lihat remotion.dev/license).
- Font Cinzel, Caveat, Inter: SIL Open Font License.
- Data peta: Natural Earth (domain publik) via paket `world-atlas`.
