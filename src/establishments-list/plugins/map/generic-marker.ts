import L, { type DivIconOptions, type PopupOptions } from 'leaflet'
import type { MapData } from './types/map-data'

export interface GenericMarkerOptions {
  html?: string | ((data: MapData) => string)
  popup?: string | ((data: MapData) => string)
  iconSize?: [number, number]
  iconAnchor?: [number, number]
  className?: string
}

export class GenericMarker<T extends MapData = MapData> {
  private data: T
  private options: GenericMarkerOptions
  private marker: L.Marker

  constructor(data: T, options: GenericMarkerOptions = {}) {
    this.data = data
    this.options = {
      iconSize: [40, 40],
      iconAnchor: [20, 40],
      className: 'generic-marker',
      ...options
    }
    
    this.marker = this.createMarker()
  }

  private createMarker(): L.Marker {
    const icon = L.divIcon({
      className: this.options.className,
      html: this.getHTML(),
      iconSize: this.options.iconSize,
      iconAnchor: this.options.iconAnchor
    })

    const marker = L.marker(this.data.coordinates, { icon })

    const popupContent = this.getPopupContent()
    if (this.options.popup && popupContent) {
      marker.bindPopup(popupContent)
    }

    return marker
  }

  private getHTML(): DivIconOptions['html']  {
    if (typeof this.options.html === 'function') {
      return this.options.html(this.data)
    }
    
    if (this.options.html) {
      return this.options.html
    }
    
    return undefined
  }

  private getPopupContent(): PopupOptions['content'] {
    if (typeof this.options.popup === 'function') {
      return this.options.popup(this.data)
    }
    
    if (this.options.popup) {
      return this.options.popup
    }
    
    return undefined
  }

  public getMarker(): L.Marker {
    return this.marker
  }

  public updateData(data: T): void {
    this.data = data
    // Recrear el marcador con los nuevos datos
    const coordinates = this.marker.getLatLng()
    this.marker.remove()
    this.marker = this.createMarker()
  }

  public updateOptions(options: Partial<GenericMarkerOptions>): void {
    this.options = { ...this.options, ...options }
    // Recrear el marcador con las nuevas opciones
    const coordinates = this.marker.getLatLng()
    this.marker.remove()
    this.marker = this.createMarker()
  }

  public remove(): void {
    this.marker.remove()
  }

  public getData(): T {
    return this.data
  }
}
