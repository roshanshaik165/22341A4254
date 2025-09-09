import React, { useState } from "react";
import { TextField, Button, Card, Typography } from "@mui/material";
import api from "../api";

export default function StatsPage() {
  const [shortcode, setShortcode] = useState("");
  const [stats, setStats] = useState(null);

  const fetchStats = async () => {
    const res = await api.get(`/api/v1/analytics/${shortcode}`);
    setStats(res.data);
  };

  return (
    <div style={{ padding: "2rem" }}>
      <Typography variant="h4">URL Analytics</Typography>
      <TextField label="Shortcode" value={shortcode}
        onChange={(e) => setShortcode(e.target.value)} />
      <Button variant="contained" onClick={fetchStats}>Get Stats</Button>

      {stats && (
        <Card style={{ margin: "1rem", padding: "1rem" }}>
          <Typography>Original URL: {stats.originalUrl}</Typography>
          <Typography>Total Clicks: {stats.totalClicks}</Typography>
          <Typography>Expiry: {new Date(stats.expiry).toLocaleString()}</Typography>
          {stats.clicks.map((c, i) => (
            <Typography key={i}>
              {c.timestamp} | {c.referrer} | {c.browser} | {c.ip}
            </Typography>
          ))}
        </Card>
      )}
    </div>
  );
}
