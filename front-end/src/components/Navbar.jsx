import React from "react";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <AppBar position="static" color="inherit" elevation={1}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Box display="flex" alignItems="center" gap={1}>
          <Heart color="#10b981" fill="#10b981" />
          <Typography
            variant="h6"
            fontWeight="bold"
            sx={{ color: "#10b981", textTransform: "uppercase" }}
          >
            HealthMate
          </Typography>
        </Box>

        <Box>
          <Button component={Link} to="/dashboard" color="success" sx={{ mr: 2 }}>
            Home
          </Button>
          <Button component={Link} to="/upload" color="success" sx={{ mr: 2 }}>
            Upload Reports
          </Button>
          <Button component={Link} to="/reports" color="success" sx={{ mr: 2 }}>
            Your Reports
          </Button>
          <Button
            component={Link}
            to="/"
            variant="contained"
            sx={{ backgroundColor: "#10b981" }}
          >
            Login / Sign Up
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}