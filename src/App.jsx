import React, { useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import { Routes, Route, Link } from "react-router-dom";

// Icons
import DashboardIcon from "@mui/icons-material/Dashboard";
import WarningIcon from "@mui/icons-material/Warning";
import AnalyticsIcon from "@mui/icons-material/Analytics";
import SettingsIcon from "@mui/icons-material/Settings";

// Pages
import Dashboard from "./pages/Dashboard";
import Alerts from "./pages/Alerts";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";

function App() {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <Box sx={{ display: "flex" }}>
      
      {/* Sidebar */}
      <Box
        sx={{
          width: 220,
          minHeight: "100vh",
          background: "#0f172a",
          color: "white",
          p: 2
        }}
      >
        <Typography variant="h6" sx={{ mb: 3 }}>
          SAP Monitor
        </Typography>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <Button component={Link} to="/" startIcon={<DashboardIcon />} color="inherit">
            Dashboard
          </Button>
          <Button component={Link} to="/alerts" startIcon={<WarningIcon />} color="inherit">
            Alerts
          </Button>
          <Button component={Link} to="/analytics" startIcon={<AnalyticsIcon />} color="inherit">
            Analytics
          </Button>
          <Button component={Link} to="/settings" startIcon={<SettingsIcon />} color="inherit">
            Settings
          </Button>
        </Box>
      </Box>

      {/* Main Content */}
      <Box
        sx={{
          flexGrow: 1,
          minHeight: "100vh",
          background: darkMode
            ? "linear-gradient(135deg, #0f172a, #1e3a8a)"
            : "#f5f5f5",
          color: darkMode ? "white" : "black"
        }}
      >
        <Routes>
          <Route path="/" element={<Dashboard darkMode={darkMode} />} />
          <Route path="/alerts" element={<Alerts darkMode={darkMode} />} />
          <Route path="/analytics" element={<Analytics darkMode={darkMode} />} />
          <Route
            path="/settings"
            element={
              <Settings darkMode={darkMode} setDarkMode={setDarkMode} />
            }
          />
        </Routes>
      </Box>
    </Box>
  );
}

export default App;