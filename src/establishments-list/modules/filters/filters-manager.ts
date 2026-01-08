import { mediator } from '../../mediator/establishments-mediator'
import { getElement } from '../../utils/get-element'
import { FilterModule } from './filter'

type Options = {
	type: 'any' | 'every'
	applyFiltersButton: HTMLButtonElement | string | null
	clearFiltersButton: HTMLButtonElement | string | null
} 

export class FiltersManager {
	private filters: FilterModule[] = []

	private options: Options = { type: 'every', applyFiltersButton: null, clearFiltersButton: null }

	private applyFiltersButton: HTMLButtonElement | null

	private clearFiltersButton: HTMLButtonElement | null

	constructor(filters: FilterModule[], options: Partial<Options> = {}) {
		this.filters = filters
		this.options = {...this.options, ...options}
		
		this.applyFiltersButton = options.applyFiltersButton ? getElement(options.applyFiltersButton) : null
		this.clearFiltersButton = options.clearFiltersButton ? getElement(options.clearFiltersButton) : null

		if (this.clearFiltersButton) {
			this.clearFiltersButton.addEventListener('click', () => {
				this.clearFilters()
			})
		}

		const applyFiltersOnChange = this.applyFiltersButton === null

		// Configurar listeners directamente con el mediator
		if (applyFiltersOnChange) {
			this.filters.forEach((filter) => {
				filter.onChange(() => {
					mediator.notifyFiltersChanged(this.getRunChecks())
				})
			})
		}

		if (!applyFiltersOnChange) {
			this.applyFiltersButton?.addEventListener('click', () => {
				mediator.notifyFiltersChanged(this.getRunChecks())
			})
		}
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

	clearFilters() {
		this.filters.forEach((filter) => {
			filter.clear()
		})
		mediator.notifyFiltersChanged(this.getRunChecks())
	}
}
