import type { Checker } from '../types/checker'
import type { AvailabilityParams } from '../availability-service'

// Definir todos los eventos de la aplicación
export interface EstablishmentsEvents {
  // Eventos de filtros
  'filters:changed': [checker: Checker]
  
  // Eventos de disponibilidad
  'availability:changed': [showNotAvailable: boolean]
  'booking-data:changed': [bookingData: AvailabilityParams]
  
  // Eventos de ordenamiento
  'sort:changed': [sortBy: string]
  
  // Eventos de estado general
  'state:changed': [state: any]
}

// Tipo para obtener el tipo de datos de un evento específico
export type EventData<T extends keyof EstablishmentsEvents> = EstablishmentsEvents[T]

// Tipo para el callback de un evento específico
export type EventCallback<T extends keyof EstablishmentsEvents> = (...args: EstablishmentsEvents[T]) => void
