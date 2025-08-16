import express from "express"
import dotenv from "dotenv"
import appRoutes from "./routes/appsRoutes.js";

dotenv.config()

const PORT=process.env.PORT
const app=express()
app.use(express.json());
app.use("/api/auth",appRoutes)
app.listen(PORT,()=>{
   console.log(`Server is running at ${PORT} `) })