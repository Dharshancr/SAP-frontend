import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Chip
} from "@mui/material";

export default function Alerts({ darkMode }) {
  const [errors, setErrors] = useState([]);

  useEffect(() => {
    fetchErrors();
  }, []);

  const fetchErrors = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/errors");
      setErrors(res.data || []); // ✅ SAFE
    } catch (err) {
      console.error(err);
      setErrors([]); // ✅ prevent crash
    }
  };

  const failed = errors?.filter(e => e.status === "FAILED") || [];

  const cardStyle = {
    background: darkMode ? "rgba(255,255,255,0.05)" : "white",
    color: darkMode ? "white" : "black",
    borderRadius: "16px"
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" sx={{ mb: 3 }}>
        🚨 Alerts Dashboard
      </Typography>

      {failed.length === 0 ? (
        <Typography>✅ No active alerts</Typography>
      ) : (
        <Grid container spacing={3}>
          {failed.map((err, i) => (
            <Grid item xs={12} md={6} key={i}>
              <Card sx={cardStyle}>
                <CardContent>
                  <Typography variant="h6">
                    {err?.message || "Unknown Error"}
                  </Typography>

                  <Typography sx={{ color: "gray" }}>
                    Module: {err?.type || "N/A"}
                  </Typography>

                  <Chip label="FAILED" color="error" sx={{ mt: 1 }} />
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}