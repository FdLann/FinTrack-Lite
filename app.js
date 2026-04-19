import express from "express";
import financeRoutes from "./src/routes/financeRoutes.js";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const PORT = 3000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(express.json());
app.use(express.static("public")); // Menyajikan file statis dari folder public

// Routes
app.use("/api/finance", financeRoutes);

app.listen(PORT, () => {
  console.log(`Server jalan di http://localhost:${PORT}`);
});
