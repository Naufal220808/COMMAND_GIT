import express from "express";

import { addSeats, deleteSeats } from "../controller/seats.controller.js";

const app = express();

// Seats
app.post("/addSeats", addSeats);
app.delete("/DeleteSeats", authorize, isAdmin, deleteSeats);

export default app;