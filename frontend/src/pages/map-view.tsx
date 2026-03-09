import { useState, useEffect, useRef } from 'react';
import L from 'leaflet';
import { getScoreColor, Commune, fetchCommunes } from '@/data/data';
import 'leaflet/dist/leaflet.css';

// France center coordinates and bounds
const FRANCE_CENTER: [number, number] = [46.2276, 2.2137];
const FRANCE_BOUNDS: [[number, number], [number, number]] = [
  [42.3, -5.3],  // Southwest corner
  [51.0, 8.3]    // Northeast corner
];

interface MapViewProps {
  onCommuneSelect: (communeId: string) => void;
}

export function MapView({ onCommuneSelect }: MapViewProps) {
  const [hoveredCommune, setHoveredCommune] = useState<string | null>(null);
  const [communes, setCommunes] = useState<Commune[]>([]);
  const [loading, setLoading] = useState(true);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.Marker[]>([]);

  useEffect(() => {
    fetchCommunes()
      .then(setCommunes)
      .finally(() => setLoading(false));
  }, []);

  // Initialize map
  useEffect(() => {
    if (loading || !communes.length) return;

    const mapContainer = document.getElementById('map-container');
    if (!mapContainer) {
      console.error('Map container not found');
      return;
    }

    try {
      const map = L.map('map-container', { minZoom: 6, zoomControl: false, attributionControl: false }).setView(FRANCE_CENTER, 6);
      map.setMaxBounds(FRANCE_BOUNDS);
      
      mapRef.current = map;

      // Add tile layer
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '',
        opacity: 0.8
      }).addTo(map);

      // Map zoom -> population threshold mapping (tweak values as needed)
      const populationThresholdForZoom = (z: number) => {
        if (z <= 6) return 100000;
        if (z === 7) return 80000;
        if (z === 8) return 60000;
        if (z === 9) return 40000;
        if (z === 10) return 20000;
        if (z === 11) return 10000;
        if (z === 12) return 5000;
        return 0;
      };

      const colorMap: { [key: string]: string } = {
        'good': '#22c55e',
        'medium': '#f97316',
        'critical': '#ef4444'
      };

      const updateMarkers = () => {
        const zoom = map.getZoom();
        const minPop = populationThresholdForZoom(zoom);
        const bounds = map.getBounds();

        // remove previous markers
        markersRef.current.forEach(marker => map.removeLayer(marker));
        markersRef.current = [];

        communes
          .filter(c => (c.population || 0) >= minPop)
          .filter(c => {
            const lat = c.latitude || 46.2;
            const lng = c.longitude || 2.2;
            return bounds.contains([lat, lng]);
          })
          .forEach((commune) => {
            const scoreColor = getScoreColor((commune.bikeStations ?? 0) as number);
            const color = colorMap[scoreColor] || '#22c55e';

            const customIcon = L.divIcon({
              html: `
                <div style="
                  background-color: ${color};
                  width: 32px;
                  height: 32px;
                  border-radius: 50%;
                  border: 3px solid ${color};
                  opacity: 0.8;
                "></div>
              `,
              className: 'cursor-pointer',
              iconSize: [32, 32],
              iconAnchor: [16, 16],
              popupAnchor: [0, -16]
            });

            const marker = L.marker(
              [commune.latitude || 46.2, commune.longitude || 2.2],
              { icon: customIcon }
            )
              .bindPopup(`
                <div class="text-sm">
                  <strong>${commune.name}</strong>
                  <div>Population: ${commune.population ?? 'N/A'}</div>
                  <div>Station Velo: ${commune.bikeStations ? commune.bikeStations : 'N/A'}</div>
                  <button onclick="window.onCommuneClick && window.onCommuneClick('${commune.id}')" 
                    class="mt-2 px-2 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-700 w-full">
                    Voir détails
                  </button>
                </div>
              `)
              .addTo(map);

            markersRef.current.push(marker);
          });
      };

      updateMarkers();
      map.on('zoomend', updateMarkers);
      map.on('moveend', updateMarkers);

      // Store onCommuneSelect in window for popup button access
      (window as any).onCommuneClick = onCommuneSelect;

      return () => {
        if (mapRef.current) {
          mapRef.current.remove();
        }
      };
    } catch (error) {
      console.error('Error initializing map:', error);
    }
  }, [communes, loading, onCommuneSelect]);

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-4rem)]">
      {/* Map Section */}
      <div className="flex-1 bg-neutral-950 relative">
        <div className="absolute top-4 left-4 z-[400] bg-neutral-900/95 border border-neutral-800 rounded-sm p-4 max-w-xs">
          <h2 className="text-sm text-neutral-400 mb-3">Indice mobilité durable</h2>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-sm bg-green-600/40 border border-green-600"></div>
              <span className="text-xs text-neutral-300">Bon (+200)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-sm bg-orange-600/40 border border-orange-600"></div>
              <span className="text-xs text-neutral-300">Moyen (1-200)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-sm bg-red-600/40 border border-red-600"></div>
              <span className="text-xs text-neutral-300">Critique (0)</span>
            </div>
          </div>
        </div>

        {/* Leaflet Map Container */}
        {loading ? (
          <div className="w-full h-full flex items-center justify-center text-neutral-400">
            Chargement de la carte...
          </div>
        ) : (
          <div id="map-container" className="w-full h-full" />
        )}
      </div>
      <div className="lg:w-96 bg-neutral-900 border-l border-neutral-800 p-6 overflow-y-auto">
        <h2 className="text-lg text-neutral-100 mb-4">Statistiques nationales</h2>
        
        <div className="space-y-4">
          <div className="bg-neutral-950 border border-neutral-800 rounded-sm p-4">
            <div className="text-xs text-neutral-400 mb-1">Communes analysées</div>
            <div className="text-2xl text-neutral-100 font-mono">{communes.length}</div>
          </div>

          <div className="bg-neutral-950 border border-neutral-800 rounded-sm p-4">
            <div className="text-xs text-neutral-400 mb-1">Nombre moyen station velo</div>
            <div className="text-2xl text-neutral-100 font-mono">
              {Math.round(communes.reduce((acc, c) => acc + c.bikeStations, 0) / communes.length)}
            </div>
          </div>

          <div className="bg-neutral-950 border border-neutral-800 rounded-sm p-4">
            <div className="text-xs text-neutral-400 mb-2">Répartition</div>
            <div className="space-y-2">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-green-400">Bon</span>
                  <span className="text-neutral-300">{communes.filter(c => c.bikeStations >= 75).length}</span>
                </div>
                <div className="w-full bg-neutral-800 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className="bg-green-600 h-full" 
                    style={{ width: `${(communes.filter(c => c.bikeStations >= 200).length / communes.length) * 100}%` }}
                  ></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-orange-400">Moyen</span>
                  <span className="text-neutral-300">{communes.filter(c => c.bikeStations >= 1 && c.bikeStations < 200).length}</span>
                </div>
                <div className="w-full bg-neutral-800 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className="bg-orange-600 h-full" 
                    style={{ width: `${(communes.filter(c => c.bikeStations >= 1 && c.bikeStations < 200).length / communes.length) * 100}%` }}
                  ></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-red-400">Critique</span>
                  <span className="text-neutral-300">{communes.filter(c => c.bikeStations < 1).length}</span>
                </div>
                <div className="w-full bg-neutral-800 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className="bg-red-600 h-full" 
                    style={{ width: `${(communes.filter(c => c.bikeStations < 1).length / communes.length) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 p-4 bg-neutral-950 border border-neutral-800 rounded-sm">
          <p className="text-xs text-neutral-400 leading-relaxed">
            Données basées sur les dernières mesures officielles. Mise à jour mensuelle.
          </p>
        </div>
      </div>
    </div>
  );
}