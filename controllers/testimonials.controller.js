const Testimonial = require("../models/testimonial.model");
const sanitize = require("mongo-sanitize");

exports.getAll = async (req, res) => {
  try {
    const testimonials = await Testimonial.find();
    res.json(testimonials);
  } catch (err) {
    res.status(500).json({ message: err });
  }
};

exports.getRandom = async (req, res) => {
  try {
    const count = await Testimonial.countDocuments();
    const rand = Math.floor(Math.random() * count);
    const testimonial = await Testimonial.findOne().skip(rand);

    if (!testimonial) {
      res.status(404).json({ message: "Not found" });
    } else {
      res.json(testimonial);
    }
  } catch (err) {
    res.status(500).json({ message: err });
  }
};

exports.getById = async (req, res) => {
  try {
    const testimonial = await Testimonial.findOne({
      id: Number(req.params.id),
    });

    if (!testimonial) {
      res.status(404).json({ message: "Not found" });
    } else {
      res.json(testimonial);
    }
  } catch (err) {
    res.status(500).json({ message: err });
  }
};

exports.create = async (req, res) => {
  try {
    const author = sanitize(req.body.author);
    const text = sanitize(req.body.text);

    const newTestimonial = new Testimonial({
      id: Math.floor(Math.random() * 1000000),
      author,
      text,
    });

    await newTestimonial.save();

    res.json({ message: "OK" });
  } catch (err) {
    res.status(500).json({ message: err });
  }
};

exports.update = async (req, res) => {
  try {
    const testimonial = await Testimonial.findOne({
      id: Number(req.params.id),
    });

    if (!testimonial) {
      return res.status(404).json({ message: "Not found" });
    }

    const { author, text } = req.body;

    testimonial.author = author;
    testimonial.text = text;

    await testimonial.save();

    res.json({ message: "OK" });
  } catch (err) {
    res.status(500).json({ message: err });
  }
};

exports.remove = async (req, res) => {
  try {
    const testimonial = await Testimonial.findOne({
      id: Number(req.params.id),
    });

    if (!testimonial) {
      return res.status(404).json({ message: "Not found" });
    }

    await Testimonial.deleteOne({ id: Number(req.params.id) });

    res.json({ message: "OK" });
  } catch (err) {
    res.status(500).json({ message: err });
  }
};
