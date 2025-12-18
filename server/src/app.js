import express from "express"
import cors from "cors"
import helmet from "helmet"

const app = express()

app.use(helmet())
app.use(cors({ origin: true, credentials: true }))
app.use(express.json())

app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK" })
})

export default app
