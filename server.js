import express from "express";
import fetch from "node-fetch";
import cors from "cors";
import multer from "multer";

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const upload = multer();

app.post('/api/generate', upload.none(), async (req, res) => {
  try {
    const HF_TOKEN = process.env.HF_TOKEN;
    if (!HF_TOKEN) return res.status(500).json({ error: 'HF_TOKEN not set on server' });

    let { feature, prompt } = req.body;
    if (!prompt) {
      const map = {
        gabung: 'Foto realistis orang memegang produk, pencahayaan profesional, kualitas tinggi',
        wedding: 'Foto prewedding romantis di pantai saat sunset, pasangan bahagia, sinematik',
        poster: 'Poster produk UMKM profesional, teks tebal, latar bersih, desain modern',
        studio: 'Foto produk studio, latar putih, pencahayaan sempurna, detail tajam',
        karikatur: 'Karikatur 3D ekspresif, gaya menyenangkan, warna vibrant',
        reverse: 'Restore foto lama rusak menjadi HD, warna natural, retouch profesional',
        fotografer: 'Foto keluarga di pantai Bali, golden hour, pose natural',
        carosel: '5 slide carousel Instagram untuk 1 produk, berbagai sudut, desain bersih'
      };
      prompt = map[feature] || 'Foto profesional berkualitas tinggi, sinematik';
    }

    const modelUrl = 'https://api-inference.huggingface.co/models/runwayml/stable-diffusion-v1-5';

    const response = await fetch(modelUrl, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${HF_TOKEN}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ inputs: prompt })
    });

    if (!response.ok) {
      const text = await response.text();
      return res.status(500).json({ error: text });
    }

    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    res.set('Content-Type', 'image/png');
    res.send(buffer);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: String(err) });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
