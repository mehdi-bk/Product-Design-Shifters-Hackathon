import { useState } from 'react';
import { X, Plus } from 'lucide-react';
import { initiatives, Initiative } from '@/data/initiatives-data';

export function CommuneComparison() {
  const [selectedInitiatives, setSelectedInitiatives] = useState<Initiative[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredInitiatives = initiatives.filter(init =>
    init.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    init.commune.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addInitiative = (init: Initiative) => {
    if (selectedInitiatives.length < 4 && !selectedInitiatives.find(i => i.id === init.id)) {
      setSelectedInitiatives([...selectedInitiatives, init]);
    }
  };

  const removeInitiative = (id: string) => {
    setSelectedInitiatives(selectedInitiatives.filter(i => i.id !== id));
  };

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      'mobilité': '#3b82f6',
      'énergie': '#f59e0b',
      'biodiversité': '#10b981',
      'déchets': '#8b5cf6',
      'sobriété': '#ec4899',
      'eau': '#06b6d4',
    };
    return colors[type] || '#6b7280';
  };

  const metrics = [
    { label: 'CO2 Économisé/an', key: 'co2Saved', unit: 't', format: (v: number) => v.toLocaleString() },
    { label: 'Budget Investi', key: 'budgetInvested', unit: '€M', format: (v: number) => (v / 1000000).toFixed(1) },
    { label: 'Bénéficiaires', key: 'beneficiaries', unit: 'k', format: (v: number) => (v / 1000).toFixed(0) },
    { label: 'ROI Écologique', key: 'roiEcologique', unit: 'kg/€', format: (v: number) => Math.round(v) },
    { label: 'Efficacité CO2/€', key: 'efficiencyCO2perEuro', unit: 'kg/€', format: (v: number) => v.toFixed(3) },
    { label: 'Efficacité Personnes/€', key: 'efficiencyPeoplePerEuro', unit: 'p/€', format: (v: number) => v.toFixed(4) },
    { label: 'Durée', key: 'duration', unit: 'ans', format: (v: number) => v.toString() },
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Comparateur d'Initiatives</h1>
        <p className="text-neutral-400">Sélectionnez jusqu'à 4 initiatives pour les comparer côte à côte</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Selection Panel */}
        <div className="lg:col-span-1">
          <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-4 sticky top-6">
            <h2 className="font-bold mb-4">Sélectionner des initiatives</h2>

            {/* Search */}
            <input
              type="text"
              placeholder="Chercher..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-neutral-800 border border-neutral-700 rounded px-3 py-2 text-sm mb-4 focus:outline-none focus:border-blue-500"
            />

            {/* List */}
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {filteredInitiatives.map(init => (
                <button
                  key={init.id}
                  onClick={() => addInitiative(init)}
                  disabled={selectedInitiatives.length >= 4 && !selectedInitiatives.find(i => i.id === init.id)}
                  className="w-full text-left p-2 rounded text-sm border border-neutral-700 hover:bg-neutral-800/50 disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  <div className="flex items-center gap-2">
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: getTypeColor(init.type) }}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="truncate font-medium text-xs">{init.name}</div>
                      <div className="text-xs text-neutral-500">{init.commune}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Count */}
            <div className="mt-4 text-xs text-neutral-500">
              {selectedInitiatives.length} / 4 sélectionnées
            </div>
          </div>
        </div>

        {/* Comparison Panel */}
        <div className="lg:col-span-3">
          {selectedInitiatives.length === 0 ? (
            <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-12 text-center">
              <Plus className="w-12 h-12 text-neutral-600 mx-auto mb-4" />
              <p className="text-neutral-400">Sélectionnez des initiatives pour commencer la comparaison</p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Selected Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {selectedInitiatives.map(init => (
                  <div key={init.id} className="bg-neutral-900 border border-neutral-800 rounded-lg p-4 relative">
                    <button
                      onClick={() => removeInitiative(init.id)}
                      className="absolute top-2 right-2 text-neutral-500 hover:text-neutral-300"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <div className="flex items-center gap-2 mb-3">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: getTypeColor(init.type) }}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-sm truncate">{init.name}</div>
                        <div className="text-xs text-neutral-500">{init.commune}</div>
                      </div>
                    </div>
                    <div className="space-y-2 text-xs">
                      <div>
                        <span className="text-neutral-400">CO2/an:</span>
                        <span className="float-right text-green-400 font-mono">{init.co2Saved.toLocaleString()}t</span>
                      </div>
                      <div>
                        <span className="text-neutral-400">Budget:</span>
                        <span className="float-right text-blue-400 font-mono">{(init.budgetInvested / 1000000).toFixed(1)}M€</span>
                      </div>
                      <div>
                        <span className="text-neutral-400">ROI:</span>
                        <span className="float-right text-yellow-400 font-mono">{Math.round(init.roiEcologique)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Metrics Table */}
              <div className="bg-neutral-900 border border-neutral-800 rounded-lg overflow-hidden">
                <table className="w-full text-sm">
                  <tbody>
                    {metrics.map((metric, idx) => (
                      <tr key={metric.key} className={idx % 2 === 0 ? 'bg-neutral-800/30' : ''}>
                        <td className="px-4 py-3 font-medium text-neutral-300 w-32">{metric.label}</td>
                        {selectedInitiatives.map(init => {
                          const value = (init as any)[metric.key];
                          const max = Math.max(...selectedInitiatives.map((i: any) => i[metric.key]));
                          const percentage = (value / max) * 100;

                          return (
                            <td key={init.id} className="px-4 py-3">
                              <div className="space-y-1">
                                <div className="font-mono text-sm">
                                  {metric.format(value)} {metric.unit}
                                </div>
                                <div className="w-full bg-neutral-800 h-1.5 rounded-full overflow-hidden">
                                  <div
                                    className="h-full bg-gradient-to-r from-blue-500 to-blue-400 transition-all"
                                    style={{ width: `${percentage}%` }}
                                  />
                                </div>
                              </div>
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Summary */}
              <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
                <h3 className="font-bold mb-4">Résumé Comparatif</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div>
                    <div className="text-xs text-neutral-400 mb-1">Total CO2/an</div>
                    <div className="text-xl font-bold text-green-400">
                      {selectedInitiatives.reduce((sum, i) => sum + i.co2Saved, 0).toLocaleString()} t
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-neutral-400 mb-1">Total Budget</div>
                    <div className="text-xl font-bold text-blue-400">
                      {(selectedInitiatives.reduce((sum, i) => sum + i.budgetInvested, 0) / 1000000).toFixed(1)} M€
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-neutral-400 mb-1">Total Bénéficiaires</div>
                    <div className="text-xl font-bold text-purple-400">
                      {(selectedInitiatives.reduce((sum, i) => sum + i.beneficiaries, 0) / 1000).toFixed(0)} k
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-neutral-400 mb-1">ROI Moyen</div>
                    <div className="text-xl font-bold text-yellow-400">
                      {Math.round(selectedInitiatives.reduce((sum, i) => sum + i.roiEcologique, 0) / selectedInitiatives.length)}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-neutral-400 mb-1">Plus Efficace (CO2/€)</div>
                    <div className="text-xl font-bold text-green-400">
                      {Math.max(...selectedInitiatives.map(i => i.efficiencyCO2perEuro)).toFixed(3)}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-neutral-400 mb-1">Plus Large Impact</div>
                    <div className="text-xl font-bold text-blue-400">
                      {selectedInitiatives.find(i => i.beneficiaries === Math.max(...selectedInitiatives.map(x => x.beneficiaries)))?.commune}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
