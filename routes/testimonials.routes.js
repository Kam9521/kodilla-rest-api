const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/testimonials", (req, res) => {
  res.json(db.testimonials);
});

router.get("/testimonials/random", (req, res) => {
  const randomIndex = Math.floor(Math.random() * db.testimonials.length);

  res.json(db.testimonials[randomIndex]);
});

router.get("/testimonials/:id", (req, res) => {
  const id = Number(req.params.id);

  const testimonial = db.testimonials.find((item) => item.id === id);

  res.json(testimonial);
});

router.post("/testimonials", (req, res) => {
  const { author, text } = req.body;

  const newTestimonial = {
    id: Math.floor(Math.random() * 1000000),
    author,
    text,
  };

  db.testimonials.push(newTestimonial);

  res.json({ message: "OK" });
});

router.put("/testimonials/:id", (req, res) => {
  const id = Number(req.params.id);
  const { author, text } = req.body;

  const testimonial = db.testimonials.find((item) => item.id === id);

  if (testimonial) {
    testimonial.author = author;
    testimonial.text = text;
  }

  res.json({ message: "OK" });
});

router.delete("/testimonials/:id", (req, res) => {
  const id = Number(req.params.id);

  const index = db.testimonials.findIndex((item) => item.id === id);

  if (index !== -1) {
    db.testimonials.splice(index, 1);
  }

  res.json({ message: "OK" });
});

module.exports = router;
