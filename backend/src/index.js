// import dotenv from "dotenv";
// dotenv.config(); // only once

// import fetch from "node-fetch";

// // Function to fetch APOD for a single date
// async function fetchAPOD(date) {
//   const apiKey = process.env.NASA_API_KEY; 
//   const url = `https://api.nasa.gov/planetary/apod?api_key=${apiKey}${date ? `&date=${date}` : ""}`;

//   console.log("Fetching URL:", url);
//   const response = await fetch(url);

//   if (!response.ok) {
//     throw new Error(`NASA API error: ${response.status} ${response.statusText}`);
//   }

//   const data = await response.json();
//   return data;
// }

// // Test function
// async function testAPOD() {
//   try {
//     const data = await fetchAPOD(); // fetch today's APOD
//     console.log("NASA APOD Data:", data);
//   } catch (err) {
//     console.error("Error fetching APOD:", err.message);
//   }
// }

// // Run test
// testAPOD();


import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import fetch from "node-fetch";

dotenv.config();

const app = express();
app.use(cors()); // Allow frontend requests

// Function to fetch APOD from NASA API
async function fetchAPOD(date) {
const apiKey = process.env.NASA_API_KEY;
const url = `https://api.nasa.gov/planetary/apod?api_key=${apiKey}${date ? `&date=${date}` : ""}`;

console.log("Fetching URL:", url);
const response = await fetch(url);

if (!response.ok) {
throw new Error(`NASA API error: ${response.status} ${response.statusText}`);
}

const data = await response.json();
return data;
}

// Endpoint for single APOD
app.get("/apod", async (req, res) => {
const date = req.query.date;
try {
const data = await fetchAPOD(date);
res.json(data);
} catch (err) {
res.status(500).json({ error: err.message });
}
});

// Optional: endpoint for APOD range
app.get("/apod-range", async (req, res) => {
const { start_date, end_date } = req.query;
try {
const response = await fetch(`https://api.nasa.gov/planetary/apod?api_key=${process.env.NASA_API_KEY}&start_date=${start_date}&end_date=${end_date}`);
const data = await response.json();
res.json(data);
} catch (err) {
res.status(500).json({ error: err.message });
}
});

// Start server
const PORT = 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
