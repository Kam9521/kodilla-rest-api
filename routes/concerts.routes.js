const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/concerts", (req, res) => {
  res.json(db.concerts);
});

router.get("/concerts/:id", (req, res) => {
  const id = Number(req.params.id);

  const concert = db.concerts.find((item) => item.id === id);

  res.json(concert);
});

router.post("/concerts", (req, res) => {
  const { performer, genre, price, day, image } = req.body;

  const newConcert = {
    id: Math.floor(Math.random() * 1000000),
    performer,
    genre,
    price,
    day,
    image,
  };

  db.concerts.push(newConcert);

  res.json({ message: "OK" });
});

router.put("/concerts/:id", (req, res) => {
  const id = Number(req.params.id);
  const { performer, genre, price, day, image } = req.body;

  const concert = db.concerts.find((item) => item.id === id);

  if (concert) {
    concert.performer = performer;
    concert.genre = genre;
    concert.price = price;
    concert.day = day;
    concert.image = image;
  }

  res.json({ message: "OK" });
});

router.delete("/concerts/:id", (req, res) => {
  const id = Number(req.params.id);

  const index = db.concerts.findIndex((item) => item.id === id);

  if (index !== -1) {
    db.concerts.splice(index, 1);
  }

  res.json({ message: "OK" });
});

module.exports = router;
