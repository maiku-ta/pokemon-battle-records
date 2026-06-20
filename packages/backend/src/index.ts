import express from "express";

const app = express();
const PORT = process.env.PORT ?? 3000;

app.use(express.json());

// 疎通確認用のヘルスチェックエンドポイント
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`backend server listening on http://localhost:${PORT}`);
});
