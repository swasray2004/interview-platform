import dotenv from "dotenv"
import http from "http"
import app from "./app.js"
import connectDB from "./config/database.js"
import { initSocket } from "./sockets/index.js"

dotenv.config()

const PORT = process.env.PORT || 5000

// Create HTTP server (required for Socket.IO & WebRTC)
const server = http.createServer(app)

// Connect MongoDB
await connectDB()
console.log("MongoDB connection attempt finished");

// Initialize Socket.IO
initSocket(server)

// Start server
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`)
})

// Graceful shutdown
process.on("SIGINT", () => {
  console.log("🔻 Server shutting down...")
  server.close(() => process.exit(0))
})
