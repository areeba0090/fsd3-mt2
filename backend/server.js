import dns from "node:dns";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.js";

import eventRoutes from "./routes/event.routes.js";

import registrationRoutes from "./routes/registration.routes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/events", eventRoutes);

app.use("/api/registrations", registrationRoutes);

app.get("/", (req, res) => {
  res.send("Campus Event API is running");
});

const PORT = process.env.PORT || 5000;
dns.setServers(["8.8.8.8", "8.8.4.4"]);
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
