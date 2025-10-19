import React from "react";
import { Container, Typography, Paper } from "@mui/material";

export default function AuthPage() {
  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Login / Sign Up
      </Typography>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography color="text.secondary">
          (Coming soon: add your authentication UI here)
        </Typography>
      </Paper>
    </Container>
  );
}
