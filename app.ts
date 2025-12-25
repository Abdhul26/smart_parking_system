import express from 'express'
import { ParkingRepository } from './src/repositories/ParkingRepository'
import { ParkingService } from './src/services/ParkingService'
import { ParkingController } from './src/controllers/ParkingController'

const app = express()
app.use(express.json())

// Dependency Injection (Key Interview Concept)
const repo = new ParkingRepository()
const service = new ParkingService(repo)
const controller = new ParkingController(service)

// Routes
app.post('/entry', controller.entry)
app.post('/exit', controller.exit)

const PORT = 3000
app.listen(PORT, () => {
  console.log(`Smart Parking Lot running on port ${PORT}`)
})
