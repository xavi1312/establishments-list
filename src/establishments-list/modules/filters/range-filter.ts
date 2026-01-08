import { getElement } from '../../utils/get-element'
import { FilterModule } from './filter'

export class RangeFilterModule extends FilterModule {
	private $minInput: HTMLInputElement
	private $maxInput: HTMLInputElement

	private min: number | null = null

	private max: number | null = null

	constructor(selector: string | HTMLInputElement) {
		super()

		const range = getElement(selector)

		this.$minInput = range.querySelector('[name="min-price"]') as HTMLInputElement
		this.$maxInput = range.querySelector('[name="max-price"]') as HTMLInputElement

		this.setupEventListeners()
	}

	private setupEventListeners() {
		this.$minInput.addEventListener('change', (ev) => {
			const target = ev.target as HTMLInputElement
			this.min = target.value ? Number(target.value) : null
			this.triggerFilterChanged()
		})
		this.$maxInput.addEventListener('change', (ev) => {
			const target = ev.target as HTMLInputElement
			this.max = target.value ? Number(target.value) : null
			this.triggerFilterChanged()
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

	clear() {
		this.min = null
		this.max = null

		this.$minInput.value = ''
		this.$maxInput.value = ''
	}
}
