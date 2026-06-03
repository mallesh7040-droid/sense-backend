# 🔌 Telemetry Data Gateway (sense-backend)

A lightweight Node.js and Express.js gateway server designed to route real-time telemetry streams from edge microcontrollers (ESP32) to cloud-based real-time datastores. This serves as the backend infrastructure for the **Real-Time Athlete Monitoring Dashboard**.

---

## 🏗️ Role in System Architecture

```
[ ESP32 Edge Device ] 
       │ (HTTP POST /data)
       ▼
[ Node.js Express Gateway (This Repo) ] 
       │ (REST PUT /latest.json)
       ▼
[ Firebase Realtime Database ] 
       │ (WebSocket Sync)
       ▼
[ React Athlete Dashboard UI ]
```

The gateway receives kinematic and PPG sensor packages from local edge devices via a low-overhead REST endpoint and relays them to a serverless Firebase Realtime Database node using the standard Firebase REST API.

---

## 🌟 Features

- **Direct Edge Logging**: Accepts POST requests with lightweight telemetry JSON bodies from microcontrollers.
- **RESTful Firebase Sync**: Automatically maps and synchronizes updates to the Firebase Realtime Database.
- **Low Latency Routing**: Streamlined route handlers designed to process payloads in sub-50ms intervals.
- **Node-Fetch Fallback**: Uses standard Node.js global fetch APIs to limit runtime dependencies.

---

## 🔌 API Endpoints

### 1. Receive Telemetry Data
- **Endpoint**: `POST /data`
- **Content-Type**: `application/json`
- **Payload**:
  ```json
  {
    "heartRate": 74,
    "spO2": 98,
    "squatCount": 24,
    "postureStatus": "GOOD",
    "fingerDetected": true,
    "fallDetected": false
  }
  ```
- **Action**: Persists payload in memory and triggers a `PUT` request to update the Firebase database reference.

### 2. Fetch Latest Telemetry
- **Endpoint**: `GET /latest`
- **Response**: Returns the most recently received JSON object.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/mallesh7040-droid/sense-backend.git
   cd sense-backend
   ```
2. Install the lightweight dependencies:
   ```bash
   npm install
   ```
3. Run the gateway server:
   ```bash
   npm start
   ```
   *The gateway boots on port `8000` (configurable via `PORT` environment variables).*
