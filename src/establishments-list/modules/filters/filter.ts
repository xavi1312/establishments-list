import type { Checker } from '../../types/checker.ts'

type Events = 'filter:changed'

export abstract class FilterModule {
	protected onFilterChange(callback: () => void) {}

	on(event: Events, callback: () => void): void {
		if (event === 'filter:changed') {
			this.onFilterChange(callback)
		}
	}

	abstract getChecker(): Checker
}
