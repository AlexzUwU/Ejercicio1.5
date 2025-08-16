// importar dependencias
import express from "express";
import dotenv from "dotenv";
import OpenAI from "openai";



// cargar configuracion de (api key)
dotenv.config();

// cargar express 
const app = express();
const PORT = process.env.PORT || 3000;

// servir el frontend (carpeta public)
app.use("/", express.static("Public"))

// middle para procesar jason
app.use(express.json());
app.use(express.urlencoded({extended:true}));

// crear una instancia de openai y pasar la api key
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

// ruta / endpoint / url
app.post('/api/traducir', async (req, res) => {
    //funcionalidad de traducir con AI
    const {texto, targetLang} = req.body;

    const promptSystem1 = "Eres un traductor profesional";
    const promptSystem2 = "Solo puedes responder con una traduccion directa que del texto que el usuario te envie. "
                            + "cualquier otra respuesta o conversacion esta prohibida.";

    const promptUser = `Traduce el siguiente texto al ${targetLang}: ${texto}`;

    //Llamar al LLM o modelo de openai
    try {
        const completion = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [
                { role: "system", content: promptSystem1 },
                { role: "system", content: promptSystem2 },
                { role: "user", content: promptUser },
            ],
            max_completion_tokens: 500,
            response_format: { type: "text" },
        });

        const translatedText = completion.choices[0].message.content;
        return res.status(200).json({ translatedText });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ error: "Error al traducir. " });
    }
});



//Servir el backend
app.listen(PORT, () => {
    console.log("servidor corriendo correctamente en http//localhost:" + PORT);
});