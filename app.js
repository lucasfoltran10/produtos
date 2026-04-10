require("dotenv").config();
const express = require("express");
const pool = require("./src/config/db"); 

const app = express();
const PORT = process.env.PORT || 3000;


app.use(express.json());


const categoriaRoutes = require("./src/routes/categoriaRoutes");
const produtoRoutes = require("./src/routes/produtoRoutes");


app.use("/api/categorias", categoriaRoutes);
app.use("/api/produtos", produtoRoutes);


app.get("/", (req, res) => {
res.send("API REST com Node.js e PostgreSQL está funcionando!");
});


app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
  console.log(`📋 Acesse http://localhost:${PORT}/api/produtos`);
  console.log(`📋 Acesse http://localhost:${PORT}/api/categorias`);
});
