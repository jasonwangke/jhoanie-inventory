# Jhoanie Inventory Web App

Aplikasi sederhana untuk tracking barang masuk dan keluar gudang.

## Cara pakai paling simpel

### 1. Setup Supabase
Buka Supabase > SQL Editor.
Copy isi file `supabase_setup.sql`.
Klik Run.

### 2. Isi environment
Rename file `.env.example` menjadi `.env`.

Isi:
VITE_SUPABASE_URL=https://vynurrytyotckjoaapfm.supabase.co
VITE_SUPABASE_ANON_KEY=anon public key Supabase Anda

### 3. Jalankan di komputer
Install Node.js dulu, lalu buka folder ini di terminal:

npm install
npm run dev

Buka link yang muncul, biasanya:
http://localhost:5173

### 4. Deploy online
Upload project ini ke GitHub, lalu import ke Vercel.
Di Vercel > Settings > Environment Variables isi:
VITE_SUPABASE_URL
VITE_SUPABASE_ANON_KEY

Klik Deploy.
