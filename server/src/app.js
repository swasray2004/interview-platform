import express from "express"
import cors from "cors"
import helmet from "helmet"
import rateLimit from "express-rate-limit"

const app = express()

// Core middleware
app.use(express.json())
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
)
app.use(helmet())

// Rate limiting
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
  })
)

// Health check
app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK" })
})

// Routes (temporary placeholders)
app.use("/api/auth", (req, res) => res.send("Auth API"))
app.use("/api/users", (req, res) => res.send("Users API"))

export default app
