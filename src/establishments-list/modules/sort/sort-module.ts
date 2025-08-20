import { mediator } from '../../mediator/establishments-mediator'

export class SortModule {
	private $select: HTMLSelectElement

	constructor(select: string | HTMLSelectElement) {
		if (typeof select === 'string') {
			this.$select = document.querySelector(select) as HTMLSelectElement
		} else {
			this.$select = select
		}
		
		// Configurar listener directamente con el mediator
		this.$select.addEventListener('change', (ev) => {
			const target = ev.target as HTMLSelectElement
			mediator.notifySortChanged(target.value)
		})
	}

	// Método on eliminado - ahora usa mediator directamente
}
