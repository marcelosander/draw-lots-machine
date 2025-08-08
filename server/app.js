const express = require("express");
const cors = require("cors");
const app = express();
const router = require("./src/router");

const port = 3001;

app.use(cors());
app.use(express.json());

app.use('/api', router); 

app.listen(port, () => {
    console.log(`Servidor rodando na porta ${port}\n\n---\n`);
});

