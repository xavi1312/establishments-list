import type { Checker } from '../../types/checker.ts'
import { CallbackManager, type EventMap } from '../../utils/callback-manager.ts'

// Definir los tipos de eventos para FilterModule
type FilterModuleEvents = {
	onChange: []
}

export abstract class FilterModule extends CallbackManager<FilterModuleEvents> {
	constructor() {
		super()
	}

	onChange(callback: () => void): void {
		this.createCallbackMethod('onChange')(callback)
	}

	protected triggerFilterChanged(): void {
		this.trigger('onChange')
	}

	abstract getChecker(): Checker

	abstract clear(): void
}
