import express from "express";

import { isAdmin, isUser } from "../middleware/roleValidation.js";
import { addTicket, getAllTicket } from "../Controllers/ticket.controllers.js";

const app = express();

app.post("/AddTicket", addTicket);
app.get("/CheckTicket", getAllTicket);

export default app;
