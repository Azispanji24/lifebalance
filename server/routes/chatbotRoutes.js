// import express from 'express';
// import fetch from 'node-fetch';
// import dotenv from 'dotenv';
// dotenv.config();

// const router = express.Router();

// router.post('/analyze', async (req, res) => {
//   const { text } = req.body;

//   try {
//     const response = await fetch('https://router.huggingface.co/v1/chat/completions', {
//       method: 'POST',
//       headers: {
//         Authorization: `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify({ inputs: `Analisis singkat, positif, dan memotivasi dari teks berikut: ${text}` }),
//     });

//     const data = await response.json();

//     if (data.error) {
//       return res.status(500).json({ error: data.error });
//     }

//     const aiResponse = data[0]?.generated_text || 'Tidak ada respons dari model.';
//     res.json({ aiResponse });
//   } catch (error) {
//     console.error('HuggingFace API Error:', error.message);
//     console.error('Full error:', error);
//     res.status(500).json({ error: 'Gagal memanggil API Hugging Face.', details: error.message });
//   }
// });

// export default router;

import express from 'express';
import fetch from 'node-fetch';
import dotenv from 'dotenv';
dotenv.config();

const router = express.Router();

router.post('/analyze', async (req, res) => {
  const { text } = req.body;

  try {
    const response = await fetch('https://router.huggingface.co/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'meta-llama/Llama-3.1-8B-Instruct', // kamu bisa ganti model lain di sini
        messages: [
          {
            role: 'system',
            content:
              'Kamu adalah asisten motivasi yang lembut dan positif. Berikan analisis singkat, membangun, dan memotivasi.',
          },
          {
            role: 'user',
            content: `Teks pengguna: ${text}`,
          },
        ],
      }),
    });

    const data = await response.json();

    if (data.error) {
      console.error('Hugging Face API Error:', data.error);
      return res.status(500).json({ error: data.error });
    }

    const aiResponse = data?.choices?.[0]?.message?.content || 'Tidak ada respons dari model.';
    res.json({ aiResponse });
  } catch (error) {
    console.error('HuggingFace API Error:', error.message);
    res.status(500).json({ error: 'Gagal memanggil API Hugging Face.', details: error.message });
  }
});

export default router;
