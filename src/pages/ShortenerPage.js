import React, { useState } from "react";
import { TextField, Button, Card, Typography } from "@mui/material";
import api from "../api";

export default function ShortenerPage() {
  const [urls, setUrls] = useState([{ url: "", validity: "", shortcode: "" }]);
  const [results, setResults] = useState([]);

  const handleChange = (index, field, value) => {
    const newUrls = [...urls];
    newUrls[index][field] = value;
    setUrls(newUrls);
  };

  const addField = () => {
    if (urls.length < 5) setUrls([...urls, { url: "", validity: "", shortcode: "" }]);
  };

  const handleSubmit = async () => {
    const resArr = [];
    for (let data of urls) {
      if (!data.url.startsWith("http")) {
        alert("Invalid URL"); return;
      }
      const res = await api.post("/api/v1/shorten", data);
      resArr.push(res.data);
    }
    setResults(resArr);
  };

  return (
    <div style={{ padding: "2rem" }}>
      <Typography variant="h4">URL Shortener</Typography>
      {urls.map((input, i) => (
        <Card key={i} style={{ margin: "1rem", padding: "1rem" }}>
          <TextField label="Long URL" fullWidth
            value={input.url} onChange={(e) => handleChange(i, "url", e.target.value)} />
          <TextField label="Validity (min)" type="number"
            value={input.validity} onChange={(e) => handleChange(i, "validity", e.target.value)} />
          <TextField label="Custom Shortcode"
            value={input.shortcode} onChange={(e) => handleChange(i, "shortcode", e.target.value)} />
        </Card>
      ))}
      <Button onClick={addField}>Add Another</Button>
      <Button variant="contained" onClick={handleSubmit}>Shorten</Button>

      {results.map((r, i) => (
        <Card key={i} style={{ margin: "1rem", padding: "1rem" }}>
          <Typography>Short: {r.shortLink}</Typography>
          <Typography>Expires: {new Date(r.expiry).toLocaleString()}</Typography>
        </Card>
      ))}
    </div>
  );
}
