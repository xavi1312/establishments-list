import type { Establishment } from '../../../types/Establishment'
import type { GenericMarkerOptions } from './generic-marker'
import { GenericMarkerFactory } from './generic-marker-factory'
import { EstablishmentAdapter } from './adapters/establishment-adapter'

export class EstablishmentMarkerFactory extends GenericMarkerFactory {
  constructor(defaultOptions: GenericMarkerOptions = {}) {
    // Configuración específica para establishments
    const establishmentOptions: GenericMarkerOptions = {
      className: 'establishment-marker',
      iconSize: [40, 40],
      iconAnchor: [20, 40],
      html: (data) => this.getEstablishmentHTML(data),
      popup: (data) => this.getEstablishmentPopup(data),
      ...defaultOptions
    }
    
    super(establishmentOptions)
  }

  private getEstablishmentHTML(data: any): string {
    const statusClass = data.available ? 'available' : 'unavailable'
    const statusText = data.available ? 'Disponible' : 'No disponible'
    
    return `
      <div class="marker-container ${statusClass}">
        <div class="marker-price">€${data.price}</div>
        <div class="marker-status">${statusText}</div>
      </div>
    `
  }

  private getEstablishmentPopup(data: any): string {
    const statusText = data.available ? 'Disponible' : 'No disponible'
    const statusClass = data.available ? 'available' : 'unavailable'
    
    return `
      <div class="establishment-popup">
        <h3>${data.name}</h3>
        <p><strong>Ubicación:</strong> ${data.location}</p>
        <p><strong>Precio:</strong> €${data.price}</p>
        <p><strong>Valoración:</strong> ${data.rate}/5</p>
        <p class="status ${statusClass}"><strong>Estado:</strong> ${statusText}</p>
      </div>
    `
  }

  createEstablishmentMarker(establishment: Establishment, options: GenericMarkerOptions = {}): any {
    const mapData = EstablishmentAdapter.toMapData(establishment)
    return this.createMarker(mapData, options)
  }
}
