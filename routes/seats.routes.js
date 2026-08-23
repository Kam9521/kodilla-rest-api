const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/seats", (req, res) => {
  res.json(db.seats);
});

router.get("/seats/:id", (req, res) => {
  const id = Number(req.params.id);

  const seat = db.seats.find((item) => item.id === id);

  res.json(seat);
});

router.post("/seats", (req, res) => {
  const { day, seat, client, email } = req.body;

  const isTaken = db.seats.some(
    (item) =>
      Number(item.day) === Number(day) && Number(item.seat) === Number(seat),
  );

  if (isTaken) {
    return res.status(409).json({
      message: "The slot is already taken...",
    });
  }

  const newSeat = {
    id: Math.floor(Math.random() * 1000000),
    day,
    seat,
    client,
    email,
  };

  db.seats.push(newSeat);

  req.io.emit("seatsUpdated", db.seats);

  res.json({ message: "OK" });
});

router.put("/seats/:id", (req, res) => {
  const id = Number(req.params.id);
  const { day, seat, client, email } = req.body;

  const seatToUpdate = db.seats.find((item) => item.id === id);

  if (seatToUpdate) {
    seatToUpdate.day = day;
    seatToUpdate.seat = seat;
    seatToUpdate.client = client;
    seatToUpdate.email = email;
  }

  req.io.emit("seatsUpdated", db.seats);
  res.json({ message: "OK" });
});

router.delete("/seats/:id", (req, res) => {
  const id = Number(req.params.id);

  const index = db.seats.findIndex((item) => item.id === id);

  if (index !== -1) {
    db.seats.splice(index, 1);
  }

  res.json({ message: "OK" });
});

module.exports = router;
