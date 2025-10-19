import React, { useState } from "react";
import {
  Container,
  Paper,
  TextField,
  Typography,
  Button,
  Box,
  CircularProgress,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import { Heart, LogIn } from "lucide-react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Enter a valid email";
    if (!formData.password) newErrors.password = "Password is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    try {
      const res = await axios.post("http://localhost:3000/api/auth/login", formData);
      console.log("response", res.data);
      navigate("/dashboard");
    } catch (error) {
      console.error("error", error);
      alert("Invalid credentials or server error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #d1fae5 0%, #99f6e4 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 2,
      }}
    >
      <Paper
        elevation={6}
        sx={{
          maxWidth: 420,
          width: "100%",
          p: 5,
          borderRadius: 4,
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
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

        <Typography
          variant="h5"
          fontWeight="bold"
          sx={{ mt: 4, color: "#064e3b" }}
        >
          Welcome Back 💚
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 4 }}>
          Sign in to continue your HealthMate journey
        </Typography>

        <Box component="form" onSubmit={handleLogin}>
          <TextField
            fullWidth
            label="Email Address"
            name="email"
            value={formData.email}
            onChange={handleChange}
            error={!!errors.email}
            helperText={errors.email}
            sx={{ mb: 3 }}
          />

          <TextField
            fullWidth
            type="password"
            label="Password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            error={!!errors.password}
            helperText={errors.password}
            sx={{ mb: 2 }}
          />

          <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
            <FormControlLabel control={<Checkbox color="success" />} label="Remember me" />
            <Typography variant="body2" color="primary" sx={{ cursor: "pointer" }}>
              Forgot Password?
            </Typography>
          </Box>

          <Button
            fullWidth
            variant="contained"
            type="submit"
            disabled={isLoading}
            startIcon={<LogIn size={18} />}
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
            {isLoading ? <CircularProgress size={24} color="inherit" /> : "Sign In"}
          </Button>
        </Box>

        <Typography variant="body2" sx={{ mt: 3 }}>
          Don’t have an account?{" "}
          <Link to="/sign-up" style={{ color: "#059669", fontWeight: 600 }}>
            Create one
          </Link>
        </Typography>
      </Paper>
    </Box>
  );
}
