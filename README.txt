
NganggurPreneurAI - Replit-ready (light mode, 8 fitur)
-----------------------------------------------------

Isi paket ini:
- server.js        -> Express server yang mem-forward prompt ke Hugging Face
- package.json     -> dependencies & start script
- public/          -> frontend (index.html, style.css, app.js)
- README           -> this file

Cara jalankan di Replit (HP / Browser):
1. Buat Repl baru -> pilih Node.js
2. Upload semua file/folder dari paket ini (atau upload ZIP and extract)
3. Di Replit sidebar, buka Secrets (kunci) -> add secret HF_TOKEN = <your hf_xxx token>
4. Buka Shell/Console di Replit -> jalankan:
   npm install
   npm start
5. Akan muncul link preview -> buka, lalu pilih fitur, upload foto, klik SULAP!

Catatan keamanan:
- Jangan commit HF_TOKEN ke GitHub. Gunakan Secrets/Environment Variables di platform.
- Model default: runwayml/stable-diffusion-v1-5 (text-to-image fallback). Untuk image-to-image, butuh model yang mendukung upload format.
