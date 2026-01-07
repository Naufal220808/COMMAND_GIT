import express from "express";
import eventRoutes from "./routes/event.routes.js";
import seatsRoutes from "./routes/seats.routes.js";
import userRoutes from "./routes/user.routes.js";
import tiketRoutes from "./routes/tiket.routes.js";

const app = express();
const port = 3000;

app.use(express.json());
app.use("/uploads", express.static("uploads"));
app.use("/tiketSales/event", eventRoutes);
app.use("/tiketSales/seats", seatsRoutes);
app.use("/tiketSales/user", userRoutes);
app.use("/tiketSales/tiket", tiketRoutes);
app.listen(port, () => console.log(`Example app listening on port ${port}!`));