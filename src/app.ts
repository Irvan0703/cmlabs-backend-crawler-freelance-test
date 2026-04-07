import express from "express";
import crawlerRoutes from "./app/crawler/routes";

const app = express();

app.use(express.json());
app.use("/api", crawlerRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});