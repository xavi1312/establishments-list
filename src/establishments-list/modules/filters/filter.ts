import type { Checker } from '../../types/checker.ts'

type Events = 'filter:changed'

export abstract class FilterModule {
	protected filterChangedCallback(callback: () => void) {}

	attach(event: Events, callback: () => void): void {
		if (event === 'filter:changed') {
			this.filterChangedCallback(callback)
		}
	}

	abstract getChecker(): Checker
}
