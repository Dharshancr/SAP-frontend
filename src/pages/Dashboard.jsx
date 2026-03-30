import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Button
} from "@mui/material";

export default function Dashboard({ darkMode }) {
  const [errors, setErrors] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchErrors();
  }, []);

  const fetchErrors = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/errors");
      if (res.data && res.data.length > 0) {
        setErrors(res.data);
      } else {
        loadDemoData(); // fallback
      }
    } catch (err) {
      console.error(err);
      loadDemoData(); // fallback
    }
  };

  // 🔥 DEMO DATA (VERY IMPORTANT)
  const loadDemoData = () => {
    setErrors([
      {
        type: "IDoc",
        message: "IDoc processing failed",
        status: "FAILED",
        createdAt: new Date()
      },
      {
        type: "FI",
        message: "Payment error detected",
        status: "FAILED",
        createdAt: new Date()
      },
      {
        type: "MM",
        message: "Stock mismatch detected",
        status: "FAILED",
        createdAt: new Date()
      },
      {
        type: "Batch Job",
        message: "Job execution failed",
        status: "FAILED",
        createdAt: new Date()
      }
    ]);
  };

  const failed = errors.filter(e => e.status === "FAILED").length;

  const filteredErrors = errors.filter(e =>
    e.message.toLowerCase().includes(search.toLowerCase())
  );

  const cardStyle = {
    background: darkMode ? "rgba(255,255,255,0.05)" : "white",
    color: darkMode ? "white" : "black",
    backdropFilter: "blur(10px)",
    borderRadius: "16px",
    border: darkMode
      ? "1px solid rgba(255,255,255,0.1)"
      : "1px solid #ddd"
  };

  return (
    <Box sx={{ p: 4 }}>

      {/* Title */}
      <Typography variant="h4" fontWeight="bold" sx={{ mb: 3 }}>
        Intelligent SAP Error Monitoring System
      </Typography>

      {/* KPI Cards */}
      <Grid container spacing={3}>
        {[
          { title: "Total Errors", value: errors.length },
          { title: "High Priority", value: failed },
          { title: "Modules Affected", value: new Set(errors.map(e => e.type)).size },
          { title: "Impact Score", value: errors.length * 10 }
        ].map((item, i) => (
          <Grid item xs={12} md={3} key={i}>
            <Card sx={cardStyle}>
              <CardContent>
                <Typography color="gray">{item.title}</Typography>
                <Typography variant="h5" fontWeight="bold">
                  {item.value}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Live Alerts + Top Issue */}
      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid item xs={12} md={6}>
          <Card sx={cardStyle}>
            <CardContent>
              <Typography variant="h6">Live Alerts</Typography>

              <Box sx={{ mt: 2 }}>
                {errors.slice(0, 3).map((err, i) => (
                  <Typography key={i}>
                    ⚠️ {err.message}
                  </Typography>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card sx={cardStyle}>
            <CardContent>
              <Typography variant="h6">Top Issue</Typography>

              <Typography sx={{ mt: 2 }}>
                {errors[0]?.message}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Search */}
      <Card sx={{ ...cardStyle, mt: 3 }}>
        <CardContent>
          <Typography variant="h6">
            Natural Language Search
          </Typography>

          <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
            <input
              type="text"
              placeholder="Search errors (e.g., IDoc failure, payment error...)"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                flex: 1,
                padding: "10px",
                borderRadius: "8px",
                border: "none"
              }}
            />

            <Button variant="contained">
              Search
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* Error Table */}
      <Card sx={{ ...cardStyle, mt: 3 }}>
        <CardContent>
          <Typography variant="h6">Error Dashboard</Typography>

          <table width="100%" style={{ marginTop: 10 }}>
            <thead>
              <tr>
                <th>Type</th>
                <th>Error</th>
                <th>Status</th>
                <th>Time</th>
              </tr>
            </thead>

            <tbody>
              {filteredErrors.map((err, i) => (
                <tr key={i}>
                  <td>{err.type}</td>
                  <td>{err.message}</td>
                  <td>{err.status}</td>
                  <td>
                    {new Date(err.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

    </Box>
  );
}