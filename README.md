# Saga Ecosystem

Aplikasi ekosistem tertutup (**closed-loop economy**) dengan mata uang internal **Koin Saga**, terhubung ke Google Sheets pada tab **`SagaLedger`** (`A1:J1`) berbasis **`username`**, serta siap di-push ke **GitHub** dan dideploy ke **Vercel** menggunakan **Environment Variables**.

## Aturan Utama Koin Saga
- **Non-Fiat:** Koin Saga hanya berlaku di dalam ekosistem Saga dan **tidak dapat dijual, dicairkan, atau ditukar ke uang fiat**. Kolom `Nilai_Rupiah` (`E1`) pada `SagaLedger` bersifat referensi non-fiat.
- **Mode Tamu (Guest):** Pengunjung dapat menjelajah katalog, video, dan mini-game gratis tanpa login. Login/daftar wajib untuk mining, jual/beli, dompet, dan kirim/terima koin.
- **Mining Iklan:** Reward **25 Koin Saga** per **24 jam** setelah menyelesaikan simulasi iklan.
- **Reward Jual Barang/Jasa:** Bonus **+5 Koin Saga** untuk penjual saat transaksi penjualan berhasil.
- **Kirim & Terima Antar-Aplikasi:** Menggunakan `username` unik yang tercatat di tab `SagaLedger`.

## Struktur Tab `SagaLedger` (`A1:J1`)
| Kolom | Header |
| :--- | :--- |
| `A1` | `ID_Transaksi` |
| `B1` | `Username` |
| `C1` | `Jenis_Mutasi` |
| `D1` | `Jumlah_Koin_Saga` |
| `E1` | `Nilai_Rupiah` |
| `F1` | `Sumber_Aplikasi` |
| `G1` | `Lawan_Transaksi` |
| `H1` | `Status` |
| `I1` | `Catatan` |
| `J1` | `Waktu_Mutasi` |

## Setup GitHub & Vercel
1. Masukkan `logo.png` ke folder `public/logo.png` dan push proyek ke **GitHub**.
2. Deploy `Code.gs` sebagai **Web App** di Google Apps Script, lalu set Script Properties (`SPREADSHEET_ID`, `LEDGER_TAB=SagaLedger`, `USERS_TAB=Users`, `API_SECRET`).
3. Import repositori ke **Vercel** dan atur **Environment Variables**:
   - `GOOGLE_APPS_SCRIPT_URL`
   - `SAGA_API_SECRET`
   - `GOOGLE_SHEET_LEDGER_TAB=SagaLedger`