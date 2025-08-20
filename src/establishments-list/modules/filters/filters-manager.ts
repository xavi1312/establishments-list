import type { Checker } from '../../types/checker.ts'
import { FilterModule } from './filter.ts'
import { mediator } from '../../mediator/establishments-mediator'

type Options = {
	type: 'any' | 'every'
}

export class FiltersManager {
	private filters: FilterModule[] = []

	private options: Options

	constructor(filters: FilterModule[], options: Options = { type: 'every' }) {
		this.filters = filters
		this.options = options
		
		// Configurar listeners directamente con el mediator
		this.filters.forEach((filter) => {
			filter.on('filter:changed', () => {
				mediator.notifyFiltersChanged(this.getRunChecks())
			})
		})
	}

	private getChecks() {
		return this.filters.map((filter) => filter.getChecker()).flat()
	}

	private getRunChecks() {
		const checks = this.getChecks()
		if (this.options.type === 'every') {
			return (el: HTMLElement) => checks.every((check) => check(el))
		}
		return (el: HTMLElement) => checks.some((check) => check(el))
	}

	// Método onChange eliminado - ahora usa mediator directamente
}
