import { EventEmitter } from '../events/event-emitter'
import type { Checker } from '../types/checker'
import type { EstablishmentsEvents } from '../events/event-types'
import { GenericMap } from '../plugins/map/generic-map'
import { EstablishmentMarkerFactory } from '../plugins/map/establishment-marker-factory'
import { EstablishmentAdapter } from '../plugins/map/adapters/establishment-adapter'
import type { GenericMarkerOptions } from '../plugins/map/generic-marker'
import type { Establishment } from '../../types/Establishment'

export class EstablishmentsMediator extends EventEmitter {
  private static instance: EstablishmentsMediator
  private map: GenericMap
  private markerFactory: EstablishmentMarkerFactory
  private establishments: Establishment[] = []

  private constructor() {
    super()
    
    // Crear factory específico para establishments
    this.markerFactory = new EstablishmentMarkerFactory()
    
    // Inyectar factory en el map genérico
    this.map = new GenericMap('#map', this.markerFactory)
  }

  static getInstance(): EstablishmentsMediator {
    if (!EstablishmentsMediator.instance) {
      EstablishmentsMediator.instance = new EstablishmentsMediator()
    }
    return EstablishmentsMediator.instance
  }

  // Eventos de filtros
  notifyFiltersChanged(checker: Checker): void {
    this.emit('filters:changed', checker)
  }

  // Eventos de disponibilidad
  notifyAvailabilityChanged(showNotAvailable: boolean): void {
    this.emit('availability:changed', showNotAvailable)
  }

  // Eventos de datos de reserva
  notifyBookingDataChanged(bookingData: EstablishmentsEvents['booking-data:changed'][0]): void {
    this.emit('booking-data:changed', bookingData)
  }

  // Eventos de ordenamiento
  notifySortChanged(sortBy: string): void {
    this.emit('sort:changed', sortBy)
  }

  // Eventos de estado general
  notifyStateChanged(state: any): void {
    this.emit('state:changed', state)
  }

  // Método para actualizar establecimientos
  public updateEstablishments(establishments: Establishment[]): void {
    this.establishments = establishments
    const mapData = establishments.map(EstablishmentAdapter.toMapData)
    this.map.updateData(mapData)
  }

  // Método para actualizar configuración de markers
  public updateMarkerConfiguration(options: Partial<GenericMarkerOptions>): void {
    this.markerFactory.updateDefaultOptions(options)
    // Recrear markers con nueva configuración
    const mapData = this.establishments.map(EstablishmentAdapter.toMapData)
    this.map.updateData(mapData)
  }

  // Método para obtener estadísticas de uso (útil para debugging)
  getStats(): { totalListeners: number; events: string[] } {
    const events = Array.from(this['events'].keys())
    const totalListeners = events.reduce((total, event) => {
      return total + this.listenerCount(event)
    }, 0)

    return {
      totalListeners,
      events
    }
  }
}

// Exportar instancia global para uso en toda la aplicación
export const mediator = EstablishmentsMediator.getInstance()
