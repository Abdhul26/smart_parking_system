import { IParkingSpot, ITicket, SpotStatus, SpotType } from '../models/types'

export class ParkingRepository {
  // Simulating Database Tables
  private spots: IParkingSpot[] = []
  private tickets: Map<string, ITicket> = new Map()

  constructor() {
    // SEED DATA: Initialize with 10 spots for demo
    this.spots.push({
      id: 'A1',
      floor: 1,
      type: SpotType.COMPACT,
      status: SpotStatus.FREE,
    })
    this.spots.push({
      id: 'A2',
      floor: 1,
      type: SpotType.LARGE,
      status: SpotStatus.FREE,
    })
    // ... add more
  }

  // QUERY: Find nearest free spot
  async findAvailableSpot(type: SpotType): Promise<IParkingSpot | undefined> {
    // Simple logic: Returns first free spot of matching type
    return this.spots.find(
      (s) => s.status === SpotStatus.FREE && s.type === type
    )
  }

  // TRANSACTION: Updates spot status atomically (Simulated)
  async updateSpotStatus(spotId: string, status: SpotStatus): Promise<boolean> {
    const spot = this.spots.find((s) => s.id === spotId)
    if (spot) {
      spot.status = status
      return true
    }
    return false
  }

  async saveTicket(ticket: ITicket): Promise<void> {
    this.tickets.set(ticket.id, ticket)
  }

  async getTicket(id: string): Promise<ITicket | undefined> {
    return this.tickets.get(id)
  }
}
