import express from "express";

import {
    SignUp,
    logIn,
    checkAccount,
    deleteUser,
    authorize,
} from "../controller/users.controller.js";
import { isAdmin, isUser } from "../middleware/role_validation.js";

const app = express();

app.post("/SignUp", SignUp);
app.post("/LogIn", logIn);
app.delete("/DeleteUser", authorize, isAdmin, deleteUser);
app.get("/CheckUser", checkAccount, isUser, isAdmin);

export default app;