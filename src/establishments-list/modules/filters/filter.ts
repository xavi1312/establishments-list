import type { Checker } from '../../types/checker.ts'
import { CallbackManager } from '../../utils/callback-manager.ts'

export abstract class FilterModule extends CallbackManager {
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
