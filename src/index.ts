import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;

app.use(express.json());

app.get("/ping", (_req, res) => {
	res.json({ ok: true, time: new Date().toISOString() });
});

app.listen(PORT, () => {
	console.log(`Server listening on http://localhost:${PORT}`);
});
