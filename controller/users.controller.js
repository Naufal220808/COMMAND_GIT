import { PrismaClient } from "@prisma/client";
import jwt from "jsonwebtoken";
import md5 from "md5";

const prisma = new PrismaClient();
const secretKey = "userticket";

export const SignUp = async (req, res) => {
  const { firstname, lastname, email, password } = req.body;
  try {
    const add = await prisma.user.create({
      data: {
        firstname: firstname,
        lastname: lastname,
        email: email,
        password: md5(password),
      },
    });
    res.status(201).json(add);
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};

export const logIn = async (req, res) => {
  const { email, password } = req.body;
  try {
    const checkUser = await prisma.user.findMany({
      where: {
        email: email,
        password: md5(password),
      },
    });
    if (checkUser) {
      const payload = JSON.stringify(checkUser);
      const token = jwt.sign(payload, secretKey);
      return res.status(200).json({
        message: "LogIn Succesfully!",
        token: token,
        User: checkUser,
      });
    }
    return res
      .status(400)
      .json("LogIn Failed 🥀🥀, check your email or your password again");
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};

export const deleteUser = async (req, res) => {
  const email = req.body;
  try {
    const Remove = await prisma.user.delete({
      where: email,
    });
    return res.status(200).json({
      msg: `User dengan email ${email.email} berhasil di hapus`,
      data: Remove,
    });
  } catch (error) {
    console.log(error);
    res.status(400).json(`User dengan email ${email.email} tidak ditemukan`);
  }
};

export const checkAccount = async (req, res) => {
  const email = req.body;
  try {
    const findUser = await prisma.user.findUnique({
      where: email,
    });
    if (!findUser) {
      return res.status(200).json("user Tidak Ditemukan");
    }
    return res.status(200).json(findUser);
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};

export const authorize = async (req, res, next) => {
  try {
    const authHeader = req.headers["authorization"];
    console.log("cek authHeader " + authHeader);
    if (authHeader) {
      const token = authHeader.split(" ")[1];
      const verifiedUser = jwt.verify(token, secretKey);
      if (!verifiedUser) {
        res.json({
          succes: false,
          auth: false,
          message: "cannot permission to acces",
        });
      } else {
        const user = Array.isArray(verifiedUser)
          ? verifiedUser[0]
          : verifiedUser;
        req.user = user;
        next();
      }
    } else {
      res.json({
        succes: false,
        message: "can't permission access",
      });
    }
  } catch (error) {
    console.log(error);
  }
};
