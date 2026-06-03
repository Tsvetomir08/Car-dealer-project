const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "db",
    user: "root",
    password: "rootpassword",
    database: "carsdb"
});

db.connect(err => {
    if (err) {
        console.log(err);
    } else {
        console.log("Connected to MySQL");
    }
});

app.get("/cars", (req, res) => {
    db.query("SELECT * FROM cars", (err, result) => {
        if (err) throw err;
        res.json(result);
    });
});

app.post("/cars", (req, res) => {

    const { brand, model, price } = req.body;

    db.query(
        "INSERT INTO cars (brand, model, price) VALUES (?, ?, ?)",
        [brand, model, price],
        (err) => {
            if (err) throw err;
            res.send("Car added");
        }
    );
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});