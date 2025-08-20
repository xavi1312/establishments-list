import { FilterModule } from './filter.ts'

export class RangeFilterModule extends FilterModule {
	private $minInput: HTMLInputElement
	private $maxInput: HTMLInputElement

	private min: number | null = null

	private max: number | null = null

	constructor(selector: string | HTMLInputElement) {
		super()

		let range 
		if (typeof selector === 'string') {
			range = document.querySelector(selector) as HTMLInputElement
		} else {
			range= selector
		}

		this.$minInput = range.querySelector('[name="min-price"]') as HTMLInputElement
		this.$maxInput = range.querySelector('[name="max-price"]') as HTMLInputElement
	}

	protected onFilterChange(callback: () => void) {
		this.$minInput.addEventListener('change', (ev) => {
			const target = ev.target as HTMLInputElement
			this.min = target.value ? Number(target.value) : null
			callback()
		})
		this.$maxInput.addEventListener('change', (ev) => {
			const target = ev.target as HTMLInputElement
			this.max = target.value ? Number(target.value) : null
			callback()
		})
	}

	private checker(el: HTMLElement) {
		const value = el.getAttribute('data-price')
		const price = Number(value)
		if (this.min === null && this.max === null) return true
		if(this.min !== null && this.max !== null) return price >= this.min && price <= this.max
		if (this.min === null && this.max !== null) return price <= this.max
		return price >= this.min!
	}

	getChecker() {
		return this.checker.bind(this)
	}
}
