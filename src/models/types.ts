export enum VehicleType {
  MOTORCYCLE,
  CAR,
  TRUCK,
}

export enum SpotType {
  MOTORCYCLE,
  COMPACT,
  LARGE,
}

export enum SpotStatus {
  FREE,
  OCCUPIED,
  MAINTENANCE,
}

export interface IParkingSpot {
  id: string
  floor: number
  type: SpotType
  status: SpotStatus
  vehicleId?: string | null // Nullable
}

export interface ITicket {
  id: string
  vehiclePlate: string
  spotId: string
  entryTime: Date
  exitTime?: Date
  amount?: number
}
