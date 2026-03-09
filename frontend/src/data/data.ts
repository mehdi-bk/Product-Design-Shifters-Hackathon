export interface Commune {
  id: string;
  name: string;
  region: string;
  departement: string;
  population: number;
  latitude: number;
  longitude: number;
  bikeStations: number;
}

const API_BASE = ((import.meta.env.VITE_API_BASE as string) || 'http://localhost:3000/api').replace(/\/+$/,'');

/**
 * Fetch list of communes from backend. On error returns an empty array (no mock data).
 */
export async function fetchCommunes(): Promise<Commune[]> {
  try {
    const res = await fetch(`${API_BASE}/citys`);
    if (!res.ok) throw new Error(`Failed to fetch communes: ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn('fetchCommunes failed, no mock data returned:', err);
    return [];
  }
}

/**
 * Fetch a single commune by name using backend. No mock fallback on error.
 */
export async function fetchCommuneByName(name: string): Promise<Commune | undefined> {
  try {
    const res = await fetch(`${API_BASE}/${encodeURIComponent(name)}`);
    if (!res.ok) throw new Error(`Failed to fetch commune ${name}: ${res.status}`);
    const data = await res.json();
    if (data && data.nom) {
      return {
        id: data.code || name.toLowerCase().replace(/\s+/g, '-'),
        name: data.nom,
        region: data.region || '',
        departement: data.departement || "",
        population: data.population || 0,
        latitude: data.latitude || 0,
        longitude: data.longitude || 0,
        bikeStations: data.bikeStations || 0,
      };
    }
    return undefined;
  } catch (err) {
    console.warn('fetchCommuneByName failed, no mock fallback:', err);
    return undefined;
  }
}

export function getScoreColor(score: number): string {
  if (score >= 200) return 'good';
  if (score >= 1) return 'medium';
  return 'critical';
}

export function getScoreLabel(score: number): string {
  if (score >= 200) return 'Bon';
  if (score >= 1) return 'Moyen';
  return 'Critique';
}
