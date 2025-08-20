import type { EstablishmentsEvents, EventCallback } from './event-types'

export class EventEmitter {
  private events: Map<string, EventCallback<any>[]> = new Map()

  on<T extends keyof EstablishmentsEvents>(event: T, callback: EventCallback<T>): void {
    if (!this.events.has(event)) {
      this.events.set(event, [])
    }
    this.events.get(event)!.push(callback as EventCallback<any>)
  }

  off<T extends keyof EstablishmentsEvents>(event: T, callback: EventCallback<T>): void {
    const callbacks = this.events.get(event)
    if (callbacks) {
      const index = callbacks.indexOf(callback as EventCallback<any>)
      if (index > -1) {
        callbacks.splice(index, 1)
      }
    }
  }

  emit<T extends keyof EstablishmentsEvents>(event: T, ...args: EstablishmentsEvents[T]): void {
    const callbacks = this.events.get(event)
    if (callbacks) {
      callbacks.forEach(callback => callback(...args))
    }
  }

  // Limpiar todos los listeners de un evento
  clear(event?: string): void {
    if (event) {
      this.events.delete(event)
    } else {
      this.events.clear()
    }
  }

  // Obtener número de listeners para un evento
  listenerCount(event: string): number {
    const callbacks = this.events.get(event)
    return callbacks ? callbacks.length : 0
  }
}
