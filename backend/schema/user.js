import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  phoneNumber: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    default: "user",
  },
  isEmailVerified: {
    type: Boolean,
    default: false,
  },
}, {
  timestamps: true
});

const UserModel = mongoose.model("users", userSchema);
export default UserModel;
