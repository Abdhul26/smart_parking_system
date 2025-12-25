import { Request, Response } from 'express'
import { ParkingService } from '../services/ParkingService'
import { VehicleType } from '../models/types'

export class ParkingController {
  constructor(private service: ParkingService) {}

  entry = async (req: Request, res: Response) => {
    try {
      const { plate, type } = req.body
      // Need validation here in real app
      const ticket = await this.service.checkIn(
        plate,
        VehicleType[type as keyof typeof VehicleType]
      )
      res.status(201).json(ticket)
    } catch (err: any) {
      res.status(400).json({ error: err.message })
    }
  }

  exit = async (req: Request, res: Response) => {
    try {
      const { ticketId } = req.body
      const receipt = await this.service.checkOut(ticketId)
      res.status(200).json(receipt)
    } catch (err: any) {
      res.status(404).json({ error: err.message })
    }
  }
}
