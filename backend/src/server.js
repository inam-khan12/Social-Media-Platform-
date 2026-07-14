import express from "express"
import cookieparser from "cookie-parser"
import dotenv from "dotenv"
import db from "./config/db.js"
import authRoutes from "./routes/auth.route.js"
import postRoutes from "./routes/post.route.js"
import likeRoutes from "./routes/like.route.js"
import commentRoutes from "./routes/comment.route.js"
import followRoutes from "./routes/follow.route.js"
import cors from "cors"

dotenv.config();


const app = express();
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}))



app.use(express.json());

app.use(cookieparser());

app.use("/api/auth" , authRoutes);
app.use("/api/posts" , postRoutes);
app.use("/api/likes" , likeRoutes)
app.use("/api/comments" , commentRoutes)
app.use("/api/follow" , followRoutes)





app.get("/",(req,res)=>{
  res.send("Social Media App Is Running........")
});

const PORT = process.env.PORT || 5000

const connectDB = async () => {
  try{
    const connection = await db.getConnection();
    console.log("Database connected successfully");
    connection.release();

  }
  catch(error)
  {
    console.log("Error In connecting to database",error)

  }
}
connectDB();


app.listen(PORT,()=>{
console.log(`app is running on port ${PORT} `)
console.log(process.env.JWT_SECRET)
});