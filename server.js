const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = process.env.PORT || 8000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

let latestData = {}; // store latest ESP32 data

// === POST route to receive data from ESP32 ===
app.post("/data", async (req, res) => {
  latestData = req.body;
  console.log("✅ Data received from ESP32:", latestData);
  
  // Forward the data to Firebase Realtime Database!
  try {
    // The .json at the end is required for the Firebase REST API
    const firebaseURL = "https://sense-2b1c2-default-rtdb.firebaseio.com/latest.json";
    
    // Using global fetch (available in Node.js 18+)
    const response = await fetch(firebaseURL, {
      method: "PUT", // PUT replaces the entire 'latest' node
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(latestData),
    });
    
    if (response.ok) {
        console.log("🔥 Successfully synced to Firebase Dashboard!");
    } else {
        console.error("Firebase sync failed:", response.status);
    }
  } catch(e) {
    console.error("Error syncing to Firebase. (If 'fetch is not defined', you need to update Node.js to v18+). Error:", e.message);
  }

  res.json({ status: "success" });
});

// === GET route to send data to frontend ===
app.get("/latest", (req, res) => {
  res.json(latestData);
});

// === Start server ===
app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Backend running on http://0.0.0.0:${PORT}`);
});
