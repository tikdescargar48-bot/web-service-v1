const express = require('express');
const axios = require('axios');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());

app.get('/download', async (req, res) => {
    const videoUrl = req.query.url;
    if (!videoUrl) return res.status(400).send({ error: "Falta el link" });

    // Lista de APIs de respaldo (Todas en una sola función)
    const apis = [
        `https://www.tikwm.com/api/?url=${videoUrl}`,
        `https://api.tiklydown.eu.org/api/download?url=${videoUrl}`,
        `https://btch.xyz/api/download/tt?url=${videoUrl}`
    ];

    for (let api of apis) {
        try {
            console.log(`Intentando con: ${api}`);
            const response = await axios.get(api, { timeout: 5000 });
            
            // Si la API responde con éxito, mandamos los datos
            if (response.data) {
                return res.json(response.data);
            }
        } catch (e) {
            console.log(`Fallo una API, intentando la siguiente...`);
            continue; // Si falla una, pasa a la otra
        }
    }

    res.status(500).json({ error: 'Todas las APIs fallaron. Revisa el link.' });
});

app.listen(port, () => console.log('Súper Motor SaveSTK en línea'));
