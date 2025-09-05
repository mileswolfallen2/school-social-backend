import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import authRoutes from "./routes/auth.js";
import postRoutes from "./routes/posts.js";

const app = express();
app.use(express.json());
app.use(cors());


// Use environment variable for database
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log("mongodb+srv://mileswa1q2_db_user:<VeNirm42K0KJkw1B>@cluster0.nn9zejb.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"))
  .catch(err => console.error(err));

// Routes
app.use("/auth", authRoutes);
app.use("/posts", postRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Backend running on port ${PORT}`));
