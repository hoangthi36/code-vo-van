import mongoose from "mongoose";

// 1️⃣ Định nghĩa schema cho User
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,        // Kiểu dữ liệu chuỗi
      required: true,      // Bắt buộc nhập
      trim: true           // Tự động bỏ khoảng trắng đầu/cuối
    },
    email: {
      type: String,
      required: true,
      unique: true,        // Không trùng email
      lowercase: true      // Tự động chuyển email về chữ thường
    },
    password: {
      type: String,
      required: true,
      minlength: 6         // Độ dài tối thiểu của mật khẩu
    },
    role: {
      type: String,
      enum: ["user", "admin"], // Chỉ được chọn 1 trong 2 giá trị này
      default: "user"
    }
  },
  {
    timestamps: true // Tự thêm createdAt và updatedAt
  }
);

// 2️⃣ Tạo model User (liên kết với collection 'users')
const User = mongoose.model("User", userSchema);

// 3️⃣ Xuất model ra để file khác dùng
export default User;
