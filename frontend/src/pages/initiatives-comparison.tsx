import { useState, useMemo } from 'react';
import { initiatives, Initiative, InitiativeType } from '@/data/initiatives-data';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ScatterChart, Scatter } from 'recharts';
import { ChevronDown } from 'lucide-react';

type SortBy = 'roi' | 'co2' | 'beneficiaries' | 'budget' | 'efficiency_people';

interface Filters {
  type?: InitiativeType;
  region?: string;
  minEfficiency?: number;
  status?: 'active' | 'planned' | 'completed';
}

export function InitiativesComparison() {
  const [sortBy, setSortBy] = useState<SortBy>('roi');
  const [filters, setFilters] = useState<Filters>({});
  const [selectedInitiative, setSelectedInitiative] = useState<Initiative | null>(null);
  const [viewMode, setViewMode] = useState<'table' | 'charts'>('table');

  // Unique values for filters
  const types = Array.from(new Set(initiatives.map(i => i.type)));
  const regions = Array.from(new Set(initiatives.map(i => i.region)));

  // Filter and sort initiatives
  const filteredInitiatives = useMemo(() => {
    let filtered = [...initiatives];

    if (filters.type) {
      filtered = filtered.filter(i => i.type === filters.type);
    }
    if (filters.region) {
      filtered = filtered.filter(i => i.region === filters.region);
    }
    if (filters.status) {
      filtered = filtered.filter(i => i.status === filters.status);
    }
    if (filters.minEfficiency) {
      filtered = filtered.filter(i => i.roiEcologique >= filters.minEfficiency);
    }

    // Sort
    switch (sortBy) {
      case 'roi':
        return filtered.sort((a, b) => b.roiEcologique - a.roiEcologique);
      case 'co2':
        return filtered.sort((a, b) => b.co2Saved - a.co2Saved);
      case 'beneficiaries':
        return filtered.sort((a, b) => b.beneficiaries - a.beneficiaries);
      case 'budget':
        return filtered.sort((a, b) => a.budgetInvested - b.budgetInvested);
      case 'efficiency_people':
        return filtered.sort((a, b) => b.efficiencyPeoplePerEuro - a.efficiencyPeoplePerEuro);
      default:
        return filtered;
    }
  }, [filters, sortBy]);

  // Chart data
  const chartData = filteredInitiatives.map(i => ({
    name: i.name.substring(0, 20) + '...',
    roi: Math.round(i.roiEcologique),
    co2: i.co2Saved,
    budget: i.budgetInvested / 1000000, // en millions
    beneficiaries: i.beneficiaries / 1000, // en milliers
    efficiency: Math.round(i.efficiencyPeoplePerEuro * 1000),
  }));

  const getTypeColor = (type: InitiativeType) => {
    const colors = {
      'mobilité': '#3b82f6',
      'énergie': '#f59e0b',
      'biodiversité': '#10b981',
      'déchets': '#8b5cf6',
      'sobriété': '#ec4899',
      'eau': '#06b6d4',
    };
    return colors[type] || '#6b7280';
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      active: 'bg-green-100 text-green-800',
      planned: 'bg-blue-100 text-blue-800',
      completed: 'bg-gray-100 text-gray-800',
    };
    const labels = {
      active: 'Actif',
      planned: 'Planifié',
      completed: 'Terminé',
    };
    return (
      <span className={`px-2 py-1 rounded text-xs font-medium ${styles[status as keyof typeof styles]}`}>
        {labels[status as keyof typeof labels]}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Comparateur d'Initiatives Écologiques</h1>
        <p className="text-neutral-400">Analysez et comparez les actions environnementales des communes françaises</p>
      </div>

      {/* Controls */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
          {/* Type Filter */}
          <div>
            <label className="block text-sm font-medium mb-2">Type d'initiative</label>
            <select
              value={filters.type || ''}
              onChange={(e) => setFilters({ ...filters, type: (e.target.value || undefined) as InitiativeType })}
              className="w-full bg-neutral-800 border border-neutral-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
            >
              <option value="">Tous les types</option>
              {types.map(type => (
                <option key={type} value={type}>
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* Region Filter */}
          <div>
            <label className="block text-sm font-medium mb-2">Région</label>
            <select
              value={filters.region || ''}
              onChange={(e) => setFilters({ ...filters, region: e.target.value || undefined })}
              className="w-full bg-neutral-800 border border-neutral-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
            >
              <option value="">Toutes les régions</option>
              {regions.map(region => (
                <option key={region} value={region}>{region}</option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <label className="block text-sm font-medium mb-2">Statut</label>
            <select
              value={filters.status || ''}
              onChange={(e) => setFilters({ ...filters, status: (e.target.value || undefined) as any })}
              className="w-full bg-neutral-800 border border-neutral-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
            >
              <option value="">Tous les statuts</option>
              <option value="active">Actif</option>
              <option value="planned">Planifié</option>
              <option value="completed">Terminé</option>
            </select>
          </div>

          {/* Sort By */}
          <div>
            <label className="block text-sm font-medium mb-2">Trier par</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortBy)}
              className="w-full bg-neutral-800 border border-neutral-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
            >
              <option value="roi">ROI Écologique</option>
              <option value="co2">Impact CO2</option>
              <option value="beneficiaries">Bénéficiaires</option>
              <option value="budget">Budget (min)</option>
              <option value="efficiency_people">Efficacité (personnes)</option>
            </select>
          </div>

          {/* View Mode */}
          <div>
            <label className="block text-sm font-medium mb-2">Affichage</label>
            <select
              value={viewMode}
              onChange={(e) => setViewMode(e.target.value as 'table' | 'charts')}
              className="w-full bg-neutral-800 border border-neutral-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
            >
              <option value="table">Tableau</option>
              <option value="charts">Graphiques</option>
            </select>
          </div>
        </div>

        {/* Results count */}
        <div className="text-sm text-neutral-400">
          Affichage de {filteredInitiatives.length} initiative{filteredInitiatives.length > 1 ? 's' : ''} sur {initiatives.length}
        </div>
      </div>

      {/* View Mode: Table */}
      {viewMode === 'table' && (
        <div className="space-y-4">
          <div className="overflow-x-auto bg-neutral-900 border border-neutral-800 rounded-lg">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-neutral-800 bg-neutral-800">
                  <th className="px-4 py-3 text-left font-medium">Initiative</th>
                  <th className="px-4 py-3 text-left font-medium">Commune</th>
                  <th className="px-4 py-3 text-right font-medium">CO2/an (t)</th>
                  <th className="px-4 py-3 text-right font-medium">Budget (€M)</th>
                  <th className="px-4 py-3 text-right font-medium">ROI</th>
                  <th className="px-4 py-3 text-right font-medium">Bénéf.</th>
                  <th className="px-4 py-3 text-center font-medium">Statut</th>
                </tr>
              </thead>
              <tbody>
                {filteredInitiatives.map(init => (
                  <tr
                    key={init.id}
                    onClick={() => setSelectedInitiative(init)}
                    className="border-b border-neutral-800 hover:bg-neutral-800/50 cursor-pointer transition"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: getTypeColor(init.type) }}
                        />
                        <span className="font-medium">{init.name.substring(0, 30)}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-neutral-400">{init.commune}</td>
                    <td className="px-4 py-3 text-right font-mono text-green-400">
                      {init.co2Saved.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-right font-mono">
                      {(init.budgetInvested / 1000000).toFixed(1)}
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-yellow-400">
                      {Math.round(init.roiEcologique)}
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-blue-400">
                      {(init.beneficiaries / 1000).toFixed(0)}k
                    </td>
                    <td className="px-4 py-3 text-center">
                      {getStatusBadge(init.status)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* View Mode: Charts */}
      {viewMode === 'charts' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* ROI Chart */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
            <h3 className="font-bold mb-4">ROI Écologique par Initiative</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#404040" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} tick={{ fontSize: 12 }} />
                <YAxis stroke="#666" />
                <Tooltip formatter={(value) => Math.round(value as number)} />
                <Bar dataKey="roi" fill="#f59e0b" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* CO2 vs Budget */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
            <h3 className="font-bold mb-4">Impact CO2 vs Budget</h3>
            <ResponsiveContainer width="100%" height={300}>
              <ScatterChart data={filteredInitiatives.map(i => ({
                x: i.budgetInvested / 1000000,
                y: i.co2Saved,
                name: i.name,
                type: i.type,
              }))}>
                <CartesianGrid strokeDasharray="3 3" stroke="#404040" />
                <XAxis dataKey="x" name="Budget (€M)" stroke="#666" />
                <YAxis dataKey="y" name="CO2 Sauvé (t/an)" stroke="#666" />
                <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                {types.map(type => (
                  <Scatter
                    key={type}
                    name={type}
                    data={filteredInitiatives.filter(i => i.type === type).map(i => ({
                      x: i.budgetInvested / 1000000,
                      y: i.co2Saved,
                    }))}
                    fill={getTypeColor(type)}
                  />
                ))}
              </ScatterChart>
            </ResponsiveContainer>
          </div>

          {/* Budget Distribution */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
            <h3 className="font-bold mb-4">Budget Investi par Initiative</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#404040" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} tick={{ fontSize: 12 }} />
                <YAxis stroke="#666" />
                <Tooltip formatter={(value) => `${value.toFixed(1)}M€`} />
                <Bar dataKey="budget" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Impact Type Distribution */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
            <h3 className="font-bold mb-4">Répartition par Type</h3>
            <div className="space-y-3">
              {types.map(type => {
                const count = filteredInitiatives.filter(i => i.type === type).length;
                const totalCO2 = filteredInitiatives
                  .filter(i => i.type === type)
                  .reduce((sum, i) => sum + i.co2Saved, 0);
                const percentage = (count / filteredInitiatives.length) * 100;
                
                return (
                  <div key={type}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="capitalize">{type}</span>
                      <span className="text-neutral-400">{count} initiative{count > 1 ? 's' : ''}</span>
                    </div>
                    <div className="w-full bg-neutral-800 rounded-full h-2 overflow-hidden">
                      <div
                        className="h-full transition-all"
                        style={{
                          width: `${percentage}%`,
                          backgroundColor: getTypeColor(type),
                        }}
                      />
                    </div>
                    <div className="text-xs text-neutral-500 mt-1">
                      {totalCO2.toLocaleString()} t CO2/an
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Detail Panel */}
      {selectedInitiative && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start mb-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: getTypeColor(selectedInitiative.type) }}
                  />
                  <h2 className="text-2xl font-bold">{selectedInitiative.name}</h2>
                </div>
                <p className="text-neutral-400">{selectedInitiative.commune}, {selectedInitiative.region}</p>
              </div>
              <button
                onClick={() => setSelectedInitiative(null)}
                className="text-2xl text-neutral-400 hover:text-neutral-200"
              >
                ✕
              </button>
            </div>

            <div className="bg-neutral-800/50 rounded-lg p-4 mb-6">
              <p className="text-neutral-300">{selectedInitiative.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-neutral-800 rounded p-4">
                <div className="text-neutral-400 text-sm mb-1">CO2 Économisé/an</div>
                <div className="text-2xl font-bold text-green-400">
                  {selectedInitiative.co2Saved.toLocaleString()} t
                </div>
              </div>
              <div className="bg-neutral-800 rounded p-4">
                <div className="text-neutral-400 text-sm mb-1">Budget Investi</div>
                <div className="text-2xl font-bold text-blue-400">
                  {(selectedInitiative.budgetInvested / 1000000).toFixed(1)}M€
                </div>
              </div>
              <div className="bg-neutral-800 rounded p-4">
                <div className="text-neutral-400 text-sm mb-1">Bénéficiaires</div>
                <div className="text-2xl font-bold text-purple-400">
                  {(selectedInitiative.beneficiaries / 1000).toFixed(0)}k
                </div>
              </div>
              <div className="bg-neutral-800 rounded p-4">
                <div className="text-neutral-400 text-sm mb-1">ROI Écologique</div>
                <div className="text-2xl font-bold text-yellow-400">
                  {Math.round(selectedInitiative.roiEcologique)}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <div className="text-neutral-400 text-sm mb-2">Efficacité CO2/€</div>
                <div className="text-lg font-mono">{selectedInitiative.efficiencyCO2perEuro.toFixed(3)} kg/€</div>
              </div>
              <div>
                <div className="text-neutral-400 text-sm mb-2">Efficacité Personnes/€</div>
                <div className="text-lg font-mono">{selectedInitiative.efficiencyPeoplePerEuro.toFixed(4)} p/€</div>
              </div>
              <div>
                <div className="text-neutral-400 text-sm mb-2">Statut</div>
                {getStatusBadge(selectedInitiative.status)}
              </div>
              <div>
                <div className="text-neutral-400 text-sm mb-2">Durée</div>
                <div className="text-lg font-mono">{selectedInitiative.duration} ans</div>
              </div>
            </div>

            <div className="bg-neutral-800/50 rounded p-4">
              <div className="text-neutral-400 text-sm mb-1">Source</div>
              <div className="text-neutral-300">{selectedInitiative.source}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
