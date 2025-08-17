import express from "express"
import { authenticate } from "../middleware/authMiddleware.js";
import { createUser, getAllUser,loginUser } from "../controllers/appControlllers.js";
const router=express.Router();
router.get("/",getAllUser)
router.post("/",createUser)
router.post("/login",loginUser)
router.get("/profile", authenticate, (req, res) => {
  res.json({
    message: "Welcome to your profile",
    user: req.user, // comes from token payload
  });
});
export default router