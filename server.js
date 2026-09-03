const express = require("express");
const cors = require("cors");
const path = require("path");
const socket = require("socket.io");
const mongoose = require("mongoose");
const helmet = require("helmet");

const Seat = require("./models/seat.model");

const testimonialsRoutes = require("./routes/testimonials.routes");
const concertsRoutes = require("./routes/concerts.routes");
const seatsRoutes = require("./routes/seats.routes");

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

mongoose.connect(process.env.MONGO_URL, {
  useNewUrlParser: true,
});

const db = mongoose.connection;

db.once("open", () => {
  console.log("Connected to the database");
});

db.on("error", (err) => {
  console.log("Database error: " + err);
});

app.use((req, res, next) => {
  req.io = io;
  next();
});

app.use("/api", testimonialsRoutes);
app.use("/api", concertsRoutes);
app.use("/api", seatsRoutes);

// Serve static files from the React app
app.use(express.static(path.join(__dirname, "/client/build")));

// Serve React app for all other routes
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "/client/build/index.html"));
});

const server = app.listen(process.env.PORT || 8000, () => {
  console.log("Server is running");
});

const io = socket(server);

io.on("connection", async (socket) => {
  console.log("New socket!");

  try {
    const seats = await Seat.find();
    socket.emit("seatsUpdated", seats);
  } catch (err) {
    console.log(err);
  }
});
