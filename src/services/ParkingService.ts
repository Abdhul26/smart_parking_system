import { ParkingRepository } from '../repositories/ParkingRepository'
import { VehicleType, SpotType, ITicket, SpotStatus } from '../models/types'

export class ParkingService {
  constructor(private repo: ParkingRepository) {}

  async checkIn(
    vehiclePlate: string,
    vehicleType: VehicleType
  ): Promise<ITicket> {
    // 1. Map Vehicle to Spot Type logic
    const requiredSpotType = this.mapVehicleToSpot(vehicleType)

    // 2. Find Spot
    const spot = await this.repo.findAvailableSpot(requiredSpotType)
    if (!spot) throw new Error('Parking Full')

    // 3. Concurrency Lock (Simulated via Repo update)
    await this.repo.updateSpotStatus(spot.id, SpotStatus.OCCUPIED)

    // 4. Generate Ticket
    const ticket: ITicket = {
      id: Math.random().toString(36).substring(7),
      vehiclePlate,
      spotId: spot.id,
      entryTime: new Date(),
    }

    await this.repo.saveTicket(ticket)
    return ticket
  }

  async checkOut(ticketId: string): Promise<ITicket> {
    const ticket = await this.repo.getTicket(ticketId)
    if (!ticket) throw new Error('Ticket not found')
    if (ticket.exitTime) throw new Error('Ticket already paid')

    // 1. Calculate Fee
    ticket.exitTime = new Date()
    const durationHours =
      (ticket.exitTime.getTime() - ticket.entryTime.getTime()) /
      (1000 * 60 * 60)
    ticket.amount = Math.ceil(durationHours) * 10 // Simple $10/hr strategy

    // 2. Free the Spot
    await this.repo.updateSpotStatus(ticket.spotId, SpotStatus.FREE)

    return ticket
  }

  private mapVehicleToSpot(vType: VehicleType): SpotType {
    // Logic: Trucks need Large, Cars need Compact (or Large), etc.
    if (vType === VehicleType.TRUCK) return SpotType.LARGE
    return SpotType.COMPACT // Simplified for 1 hour interview
  }
}
