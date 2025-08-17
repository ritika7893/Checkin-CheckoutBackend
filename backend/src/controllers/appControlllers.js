import { prisma } from "../lib/db.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import dotenv from "dotenv"
dotenv.config()
export const getAllUser = async (req, res) => {
  try {
    // use userReg (camelCase of UserReg)
    const users = await prisma.userReg.findMany();  
    res.json(users);
  } catch (err) {
    console.error("Error in getAllUser", err);
    res.status(500).json({ error: "Something went wrong" });
  }
};


export async function createUser(req, res) {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // 🔐 hash the password before saving
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.userReg.create({
      data: {
        name,
        email,
        password: hashedPassword, // ✅ store hashed password
      },
    });

    res.status(201).json({
      message: "User created successfully",
      user: { id: user.id, name: user.name, email: user.email }, // ✅ don’t return password
    });
  } catch (err) {
    console.error("Error in createUser:", err);
    res.status(500).json({ error: "Something went wrong" });
  }
}
export async function loginUser(req,res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password required" });
    }

    const user = await prisma.userReg.findUnique({
      where: { email },
    });

    if (!user) {
      return res.status(401).json({ error: "Invalid credentials" }); // don’t expose “User not found”
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const payload = { id: user.id, email: user.email };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRE || "1d",
    });

    return res.json({
      message: "Login successful",
      token,
    });
  } catch (error) {
    return res.status(500).json({
      error: "Server error",
      details: error.message,
    });
  }
}