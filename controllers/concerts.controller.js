const Concert = require("../models/concert.model");

exports.getAll = async (req, res) => {
  try {
    const concerts = await Concert.find();
    res.json(concerts);
  } catch (err) {
    res.status(500).json({ message: err });
  }
};

exports.getById = async (req, res) => {
  try {
    const concert = await Concert.findOne({
      id: Number(req.params.id),
    });

    if (!concert) {
      res.status(404).json({ message: "Not found" });
    } else {
      res.json(concert);
    }
  } catch (err) {
    res.status(500).json({ message: err });
  }
};

exports.create = async (req, res) => {
  try {
    const { performer, genre, price, day, image } = req.body;

    const newConcert = new Concert({
      id: Math.floor(Math.random() * 1000000),
      performer,
      genre,
      price,
      day,
      image,
    });

    await newConcert.save();

    res.json({ message: "OK" });
  } catch (err) {
    res.status(500).json({ message: err });
  }
};

exports.update = async (req, res) => {
  try {
    const concert = await Concert.findOne({
      id: Number(req.params.id),
    });

    if (!concert) {
      return res.status(404).json({ message: "Not found" });
    }

    const { performer, genre, price, day, image } = req.body;

    concert.performer = performer;
    concert.genre = genre;
    concert.price = price;
    concert.day = day;
    concert.image = image;

    await concert.save();

    res.json({ message: "OK" });
  } catch (err) {
    res.status(500).json({ message: err });
  }
};

exports.remove = async (req, res) => {
  try {
    const concert = await Concert.findOne({
      id: Number(req.params.id),
    });

    if (!concert) {
      return res.status(404).json({ message: "Not found" });
    }

    await Concert.deleteOne({ id: Number(req.params.id) });

    res.json({ message: "OK" });
  } catch (err) {
    res.status(500).json({ message: err });
  }
};
