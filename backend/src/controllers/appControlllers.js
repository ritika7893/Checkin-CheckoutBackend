import { prisma } from "../lib/db.js";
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
    const { name, email, password } = req.body;  // ✅ fixed typo

    if (!name || !email || !password) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const user = await prisma.userReg.create({
      data: { name, email, password },  // ✅ fixed typo
    });

    res.status(201).json({ message: "User created successfully", user }); // ✅ return created user too
  } catch (err) {
    console.error("Error in createUser:", err);
    res.status(500).json({ error: "Something went wrong" });
  }
}
