export type EventMap = Record<string, unknown[]>

// Tipo helper para obtener los argumentos de un evento específico
type EventArgs<TEvents extends EventMap, TEvent extends keyof TEvents> = TEvents[TEvent]

// Tipo helper para el callback de un evento específico
type EventCallback<TEvents extends EventMap, TEvent extends keyof TEvents> = (
  ...args: EventArgs<TEvents, TEvent>
) => void

export class CallbackManager<TEvents extends EventMap = EventMap> {
  #callbacks: Partial<{
    [K in keyof TEvents]: Array<EventCallback<TEvents, K>>
  }> = {}

  #registerCallback<TEvent extends keyof TEvents>(
    eventType: TEvent,
    callback: EventCallback<TEvents, TEvent>
  ): void {
    if (typeof callback !== 'function') return

    if (!this.#callbacks[eventType]) {
      this.#callbacks[eventType] = []
    }

    const callbacks = this.#callbacks[eventType] as Array<EventCallback<TEvents, TEvent>>
    callbacks.push(callback)
  }

  #emit<TEvent extends keyof TEvents>(
    eventType: TEvent,
    ...args: EventArgs<TEvents, TEvent>
  ): void {
    const callbacks = this.#callbacks[eventType]
    if (!callbacks) return

    callbacks.forEach((callback) => {
      try {
        ;(callback as EventCallback<TEvents, TEvent>)(...args)
      } catch (err) {
        console.error('Error in callback', eventType, err)
      }
    })
  }

  #unregisterCallback<TEvent extends keyof TEvents>(
    eventType: TEvent,
    callback: EventCallback<TEvents, TEvent>
  ): void {
    const callbacks = this.#callbacks[eventType]
    if (!callbacks) return

    this.#callbacks[eventType] = callbacks.filter((cb) => cb !== callback) as typeof callbacks
  }

  createCallbackMethod<TEvent extends keyof TEvents>(
    eventType: TEvent
  ): (callback: EventCallback<TEvents, TEvent>) => void {
    return (callback: EventCallback<TEvents, TEvent>) => {
      this.#registerCallback(eventType, callback)
    }
  }

  createUnregisterMethod<TEvent extends keyof TEvents>(
    eventType: TEvent
  ): (callback: EventCallback<TEvents, TEvent>) => void {
    return (callback: EventCallback<TEvents, TEvent>) => {
      this.#unregisterCallback(eventType, callback)
    }
  }

  trigger<TEvent extends keyof TEvents>(
    eventType: TEvent,
    ...args: EventArgs<TEvents, TEvent>
  ): void {
    this.#emit(eventType, ...args)
  }
}
