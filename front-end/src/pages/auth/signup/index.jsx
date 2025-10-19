import React, { useState } from "react";
import {
  Container,
  Paper,
  TextField,
  Typography,
  Button,
  Box,
  MenuItem,
  CircularProgress,
} from "@mui/material";
import { UserPlus, Heart } from "lucide-react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    type: "",
    phoneNumber: "",
  });

  const userTypes = [
    { value: "", label: "Select User Type" },
    { value: "admin", label: "Admin" },
    { value: "user", label: "User" },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      console.log("Sending data:", formData);
      const res = await axios.post("http://localhost:3000/api/auth/sign-up", formData);
      console.log("Signup successful:", res.data);
      alert("Signup successful!");
      navigate("/");
    } catch (err) {
      console.error("Signup error:", err.response?.data || err.message);
      alert("Signup failed! Please check your input.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #a7f3d0 0%, #6ee7b7 50%, #14b8a6 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 2,
      }}
    >
      <Paper
        elevation={6}
        sx={{
          maxWidth: 450,
          width: "100%",
          p: 5,
          borderRadius: 4,
          textAlign: "center",
          position: "relative",
        }}
      >
        {/* Logo Circle */}
        <Box
          sx={{
            position: "absolute",
            top: -35,
            left: "50%",
            transform: "translateX(-50%)",
            bgcolor: "white",
            borderRadius: "50%",
            p: 1.5,
            boxShadow: 3,
          }}
        >
          <Heart size={36} color="#10b981" fill="#10b981" />
        </Box>

        {/* Heading */}
        <Typography
          variant="h5"
          fontWeight="bold"
          sx={{ mt: 4, color: "#064e3b" }}
        >
          Create Your Account 💚
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 4 }}>
          Join HealthMate and take control of your health
        </Typography>

        {/* Signup Form */}
        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Full Name"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            sx={{ mb: 3 }}
          />

          <TextField
            fullWidth
            label="Email Address"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            sx={{ mb: 3 }}
          />

          <TextField
            fullWidth
            label="Password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            sx={{ mb: 3 }}
          />

          <TextField
            fullWidth
            select
            label="User Type"
            name="type"
            value={formData.type}
            onChange={handleChange}
            sx={{ mb: 3 }}
          >
            {userTypes.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            fullWidth
            label="Phone Number"
            type="tel"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleChange}
            sx={{ mb: 4 }}
          />

          <Button
            fullWidth
            type="submit"
            variant="contained"
            disabled={isLoading}
            startIcon={<UserPlus size={18} />}
            sx={{
              background: "linear-gradient(to right, #10b981, #059669)",
              py: 1.4,
              fontWeight: "bold",
              borderRadius: 3,
              "&:hover": {
                background: "linear-gradient(to right, #059669, #047857)",
              },
            }}
          >
            {isLoading ? <CircularProgress size={24} color="inherit" /> : "Create Account"}
          </Button>
        </Box>

        <Typography variant="body2" sx={{ mt: 3 }}>
          Already have an account?{" "}
          <Link to="/" style={{ color: "#059669", fontWeight: 600 }}>
            Sign in
          </Link>
        </Typography>
      </Paper>
    </Box>
  );
}
