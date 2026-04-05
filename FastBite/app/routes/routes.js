const express = require("express")
const path = require ("path");

function configurarRotas(app)
{
    const router = express.Router();


    //rota root
    router.get("/",(req,res) => res.sendFile(path.join(__dirname, "../../public/index.html")));

    return router;
}

module.exports = configurarRotas;
