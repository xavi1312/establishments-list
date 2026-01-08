import { getElements } from '../../utils/get-element'
import { FilterModule } from './filter'

type Options = {
	type: 'any' | 'every'
}

export class CheckboxFilterModule extends FilterModule {
	private selectedValues: string[] = []

	private options: Options

	private $checkboxes: HTMLInputElement[] = []

	constructor(
		checkboxes: string | HTMLInputElement[],
		options: Options = { type: 'every' },
	) {
		super()

		this.$checkboxes = getElements(checkboxes) ?? []

		this.options = options

		this.setupEventListeners()
	}

	private handleChange(event: Event) {
		const target = event.target as HTMLInputElement
		const { value, checked } = target
		if (checked) {
			this.selectedValues.push(value)
			return
		}
		const index = this.selectedValues.findIndex((v) => v === value)
		// @ts-ignore
		this.selectedValues = this.selectedValues.toSpliced(index, 1)
	}

	private setupEventListeners() {
		this.$checkboxes.forEach((checkbox) => {
			checkbox.addEventListener('change', (event) => {
				this.handleChange(event)
				this.triggerFilterChanged()
			})
		})
	}

	private checker(el: HTMLElement) {
		if (this.selectedValues.length === 0) return true
		
		const value = el.getAttribute('data-categories') ?? '[]'
		const categories = JSON.parse(value)

		if (this.options.type === 'any') {
			return categories.some((category: string) =>
				this.selectedValues.includes(category),
			)
		}
		return categories.every((category: string) =>
			this.selectedValues.includes(category),
		)
	}

	getChecker() {
		return this.checker.bind(this)
	}

	clear() {
		this.selectedValues = []

		this.$checkboxes.forEach((checkbox) => {
			checkbox.checked = false
		})
	}
}
