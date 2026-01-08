import { getElement } from '../../utils/get-element'
import { FilterModule } from './filter'

export class NotAvailableFilterModule extends FilterModule {
	private $checkbox: HTMLInputElement | null = null

  private includeNotAvailable: boolean = true

	constructor(checkbox: string | HTMLInputElement) {
		super()

		this.$checkbox = getElement(checkbox) ?? null

		this.setupEventListeners()
	}

	private handleChange(event: Event) {
		const target = event.target as HTMLInputElement
		const { checked } = target
		this.includeNotAvailable = checked
	}

	private setupEventListeners() {
		this.$checkbox?.addEventListener('change', (event) => {
			this.handleChange(event)
			this.triggerFilterChanged()
		})
	}

	private checker(el: HTMLElement) {
		if (this.includeNotAvailable) return true
		const available = el.getAttribute('data-available')
		return available !== 'false'
	}

	getChecker() {
		return this.checker.bind(this)
	}

	clear() {
    if (!this.$checkbox) return
		this.$checkbox.checked = false
	}
}
