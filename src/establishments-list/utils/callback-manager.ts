export class CallbackManager {
  #callbacks: Record<string, Array<(...args: unknown[]) => void>> = {}

  #registerCallback(eventType: string, callback: (...args: unknown[]) => void): void {
    if (typeof callback !== 'function') return

    if (!this.#callbacks[eventType]) {
      this.#callbacks[eventType] = []
    }

    this.#callbacks[eventType].push(callback)
  }

  #emit(eventType: string, ...args: unknown[]): void {
    if (!this.#callbacks[eventType]) return

    this.#callbacks[eventType].forEach((callback) => {
      try {
        callback.apply(null, args)
      } catch (err) {
        console.error('Error in callback', eventType, err)
      }
    })
  }

  #unregisterCallback(eventType: string, callback: (...args: unknown[]) => void): void {
    if (!this.#callbacks[eventType]) return

    this.#callbacks[eventType] = this.#callbacks[eventType].filter(
      (cb) => cb !== callback
    )
  }

  createCallbackMethod(eventType: string): (callback: (...args: unknown[]) => void) => void {
    return (callback: (...args: unknown[]) => void) => {
      this.#registerCallback(eventType, callback)
    }
  }

  createUnregisterMethod(eventType: string): (callback: (...args: unknown[]) => void) => void {
    return (callback: (...args: unknown[]) => void) => {
      this.#unregisterCallback(eventType, callback)
    }
  }

  trigger(eventType: string, ...args: unknown[]): void {
    this.#emit(eventType, ...args)
  }
}
