const Seat = require("../models/seat.model");

exports.getAll = async (req, res) => {
  try {
    const seats = await Seat.find();
    res.json(seats);
  } catch (err) {
    res.status(500).json({ message: err });
  }
};

exports.getById = async (req, res) => {
  try {
    const seat = await Seat.findOne({
      id: Number(req.params.id),
    });

    if (!seat) {
      res.status(404).json({ message: "Not found" });
    } else {
      res.json(seat);
    }
  } catch (err) {
    res.status(500).json({ message: err });
  }
};

exports.create = async (req, res) => {
  try {
    const { day, seat, client, email } = req.body;

    const isTaken = await Seat.findOne({
      day: Number(day),
      seat: Number(seat),
    });

    if (isTaken) {
      return res.status(409).json({
        message: "The slot is already taken...",
      });
    }

    const newSeat = new Seat({
      id: Math.floor(Math.random() * 1000000),
      day,
      seat,
      client,
      email,
    });

    await newSeat.save();

    const seats = await Seat.find();
    req.io.emit("seatsUpdated", seats);

    res.json({ message: "OK" });
  } catch (err) {
    res.status(500).json({ message: err });
  }
};

exports.update = async (req, res) => {
  try {
    const seatToUpdate = await Seat.findOne({
      id: Number(req.params.id),
    });

    if (!seatToUpdate) {
      return res.status(404).json({ message: "Not found" });
    }

    const { day, seat, client, email } = req.body;

    seatToUpdate.day = day;
    seatToUpdate.seat = seat;
    seatToUpdate.client = client;
    seatToUpdate.email = email;

    await seatToUpdate.save();

    const seats = await Seat.find();
    req.io.emit("seatsUpdated", seats);

    res.json({ message: "OK" });
  } catch (err) {
    res.status(500).json({ message: err });
  }
};

exports.remove = async (req, res) => {
  try {
    const seat = await Seat.findOne({
      id: Number(req.params.id),
    });

    if (!seat) {
      return res.status(404).json({ message: "Not found" });
    }

    await Seat.deleteOne({ id: Number(req.params.id) });

    const seats = await Seat.find();
    req.io.emit("seatsUpdated", seats);

    res.json({ message: "OK" });
  } catch (err) {
    res.status(500).json({ message: err });
  }
};
