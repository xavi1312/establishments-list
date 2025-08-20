import { EventEmitter } from '../events/event-emitter'
import type { Checker } from '../types/checker'
import type { EstablishmentsEvents } from '../events/event-types'

export class EstablishmentsMediator extends EventEmitter {
  private static instance: EstablishmentsMediator

  private constructor() {
    super()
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
