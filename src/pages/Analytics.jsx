import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid
} from "@mui/material";

export default function Analytics({ darkMode }) {
  const [errors, setErrors] = useState([]);

  useEffect(() => {
    fetchErrors();
  }, []);

  const fetchErrors = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/errors");
      setErrors(res.data || []);
    } catch (err) {
      console.error(err);
      setErrors([]);
    }
  };

  const idoc = errors?.filter(e => e.type === "IDoc")?.length || 0;
  const job = errors?.filter(e => e.type === "Job")?.length || 0;

  const cardStyle = {
    background: darkMode ? "rgba(255,255,255,0.05)" : "white",
    color: darkMode ? "white" : "black",
    borderRadius: "16px"
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" sx={{ mb: 3 }}>
        📊 Analytics Dashboard
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card sx={cardStyle}>
            <CardContent>
              <Typography variant="h6">Error Distribution</Typography>

              <Typography sx={{ mt: 1 }}>
                IDoc Errors: {idoc}
              </Typography>

              <Typography>
                Job Errors: {job}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}