import { getElement } from '../../utils/get-element'
import type { MapData } from './types/map-data'
import L from 'leaflet'
import 'leaflet.markercluster'
import { GenericMarkerFactory } from './generic-marker-factory'
import { GenericMarker } from './generic-marker'

// Importar estilos de Leaflet
import 'leaflet/dist/leaflet.css'
import 'leaflet.markercluster/dist/MarkerCluster.css'
import 'leaflet.markercluster/dist/MarkerCluster.Default.css'

export class GenericMap<T extends MapData = MapData> {
  private $map: HTMLElement
  private map: L.Map | null = null
  private markers: GenericMarker<T>[] = []
  private markerClusterGroup: any = null
  private data: T[] = []
  private markerFactory: GenericMarkerFactory<T>

  constructor(
    map: string | HTMLElement, 
    markerFactory: GenericMarkerFactory<T>
  ) {
    const $map = getElement<HTMLElement>(map)
    if (!$map) {
      throw new Error('Map not found')
    }
    this.$map = $map
    this.markerFactory = markerFactory
    this.initMap()
  }

  private initMap(): void {
    // Inicializar el mapa centrado en España
    this.map = L.map(this.$map).setView([40.4168, -3.7038], 6)

    // Agregar capa de OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(this.map)

    // Inicializar grupo de clustering
    this.markerClusterGroup = (L as any).markerClusterGroup({
      chunkedLoading: true,
      maxClusterRadius: 50,
      spiderfyOnMaxZoom: true,
      showCoverageOnHover: true,
      zoomToBoundsOnClick: true
    })

    this.map.addLayer(this.markerClusterGroup)
  }

  public updateData(data: T[]): void {
    this.data = data
    this.clearMarkers()
    this.addMarkers()
  }

  private clearMarkers(): void {
    if (this.markerClusterGroup) {
      this.markerClusterGroup.clearLayers()
    }
    this.markers = []
  }

  private addMarkers(): void {
    if (!this.map || !this.markerClusterGroup) return

    this.data.forEach(item => {
      const marker = this.markerFactory.createMarker(item)
      this.markers.push(marker)
      this.markerClusterGroup.addLayer(marker.getMarker())
    })
  }

  public fitBounds(): void {
    if (!this.map || this.markers.length === 0) return

    const leafletMarkers = this.markers.map(marker => marker.getMarker())
    const group = new L.FeatureGroup(leafletMarkers)
    this.map.fitBounds(group.getBounds().pad(0.1))
  }

  public setView(coordinates: [number, number], zoom: number = 10): void {
    if (!this.map) return
    this.map.setView(coordinates, zoom)
  }

  public addFilteredMarkers(data: T[]): void {
    this.clearMarkers()
    this.updateData(data)
  }

  public destroy(): void {
    if (this.map) {
      this.map.remove()
      this.map = null
    }
    this.markers = []
    this.markerClusterGroup = null
  }

  public getMarkers(): GenericMarker<T>[] {
    return [...this.markers]
  }

  public getData(): T[] {
    return [...this.data]
  }
}
