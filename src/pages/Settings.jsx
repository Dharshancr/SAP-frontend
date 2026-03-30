import React from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Switch,
  FormControlLabel,
  TextField,
  Button,
  Divider
} from "@mui/material";

export default function Settings({ darkMode, setDarkMode }) {

  const cardStyle = {
    background: darkMode ? "rgba(255,255,255,0.05)" : "white",
    color: darkMode ? "white" : "black",
    borderRadius: "16px"
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" fontWeight="bold" sx={{ mb: 3 }}>
        ⚙️ System Settings
      </Typography>

      <Card sx={cardStyle}>
        <CardContent>

          <Typography variant="h6">Appearance</Typography>

          <FormControlLabel
            control={
              <Switch
                checked={darkMode}
                onChange={() => setDarkMode(!darkMode)}
              />
            }
            label="Dark Mode"
          />

          <Divider sx={{ my: 2 }} />

          <Typography variant="h6">Notifications</Typography>

          <TextField
            fullWidth
            placeholder="Enter admin email"
            sx={{ mt: 1 }}
          />

          <Button variant="contained" sx={{ mt: 2 }}>
            Save
          </Button>

        </CardContent>
      </Card>
    </Box>
  );
}