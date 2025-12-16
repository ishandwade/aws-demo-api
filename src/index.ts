import express from "express";
import type { Request, Response } from "express";

const app = express();
const PORT = 3000;

app.get("/hello", (req: Request, res: Response) => {
  res.json({
    message: "Hello World",
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`API running on http://0.0.0.0:${PORT}`);
});