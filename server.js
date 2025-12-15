const express = require("express");
const app = express();
const port = 3000;

app.use(express.static("public"));
app.use(express.json());

app.post("/api/chat", (req, res) => {
    const userMessage = req.body.message;
    res.json({ reply: "Jawaban dari bot: " + userMessage });
});

app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`);
});
