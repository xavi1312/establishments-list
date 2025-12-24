import type { Establishment } from '../../../../types/Establishment'
import type { MapData } from '../types/map-data'

export class EstablishmentAdapter {
  static toMapData(establishment: Establishment): MapData {
    return {
      id: establishment.id || establishment.name,
      coordinates: establishment.coordinates,
      name: establishment.name,
      location: establishment.location,
      price: establishment.price,
      rate: establishment.rate,
      available: establishment.available,
      title: establishment.name,
      description: `${establishment.location} - €${establishment.price}`,
      // Agregar cualquier otra propiedad necesaria
    }
  }

  static toMarkerData(establishment: Establishment): MapData {
    return this.toMapData(establishment)
  }

  static fromMapData(data: MapData): Partial<Establishment> {
    return {
      id: data.id,
      name: data.name,
      location: data.location,
      price: data.price,
      rate: data.rate,
      available: data.available,
      coordinates: data.coordinates,
    }
  }
}
