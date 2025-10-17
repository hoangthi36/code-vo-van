// Import thư viện
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "../backend/config/connectdb.js"

// Cấu hình biến môi trường (.env)
dotenv.config();

// Khởi tạo app Express
const app = express();
connectDB();

// Middleware cơ bản
app.use(cors());               // Cho phép frontend (React) gọi API
app.use(express.json());       // Cho phép đọc JSON trong body request

// Route thử nghiệm
app.get("/", (req, res) => {
  res.json({ message: "🚀 Server backend MERN hoạt động thành công!" });
});

// Lấy cổng từ .env (hoặc mặc định 5000)
const PORT = process.env.PORT || 5000;

// Khởi động server
app.listen(PORT, () => {
  console.log(`✅ Server đang chạy ở http://localhost:${PORT}`);
});
