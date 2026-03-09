import { useState, useMemo } from 'react';
import { Trophy, TrendingUp, Users, Leaf, Zap } from 'lucide-react';
import { initiatives, Initiative, INITIATIVE_TYPES } from '@/data/initiatives-data';

type RankingMetric = 'roiEcologique' | 'co2Saved' | 'beneficiaries' | 'efficiencyCO2perEuro' | 'efficiencyPeoplePerEuro';

interface RankingTab {
  id: RankingMetric;
  label: string;
  unit: string;
  icon: React.ReactNode;
  color: string;
}

export function Rankings() {
  const [selectedMetric, setSelectedMetric] = useState<RankingMetric>('roiEcologique');
  const [typeFilter, setTypeFilter] = useState<string>('all');

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      'mobilité': 'bg-blue-500/10 border-blue-600 text-blue-400',
      'énergie': 'bg-amber-500/10 border-amber-600 text-amber-400',
      'biodiversité': 'bg-green-500/10 border-green-600 text-green-400',
      'déchets': 'bg-purple-500/10 border-purple-600 text-purple-400',
      'sobriété': 'bg-pink-500/10 border-pink-600 text-pink-400',
      'eau': 'bg-cyan-500/10 border-cyan-600 text-cyan-400',
    };
    return colors[type] || 'bg-gray-500/10 border-gray-600 text-gray-400';
  };

  const getTitleColor = (type: string) => {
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

  const rankings: RankingTab[] = [
    {
      id: 'roiEcologique',
      label: 'ROI Écologique',
      unit: 'kg CO₂/€',
      icon: <TrendingUp className="w-5 h-5" />,
      color: 'text-yellow-400'
    },
    {
      id: 'co2Saved',
      label: 'CO₂ Économisé',
      unit: 't/an',
      icon: <Leaf className="w-5 h-5" />,
      color: 'text-green-400'
    },
    {
      id: 'beneficiaries',
      label: 'Bénéficiaires',
      unit: 'personnes',
      icon: <Users className="w-5 h-5" />,
      color: 'text-purple-400'
    },
    {
      id: 'efficiencyCO2perEuro',
      label: 'Efficacité CO₂/€',
      unit: 'kg/€',
      icon: <Zap className="w-5 h-5" />,
      color: 'text-orange-400'
    },
    {
      id: 'efficiencyPeoplePerEuro',
      label: 'Efficacité Personnes/€',
      unit: 'p/€',
      icon: <Trophy className="w-5 h-5" />,
      color: 'text-blue-400'
    }
  ];

  const filteredAndSorted = useMemo(() => {
    let filtered = [...initiatives];

    if (typeFilter !== 'all') {
      filtered = filtered.filter(i => i.type === typeFilter);
    }

    return filtered.sort((a, b) => {
      const aValue = a[selectedMetric];
      const bValue = b[selectedMetric];
      return bValue - aValue;
    });
  }, [selectedMetric, typeFilter]);

  const formatValue = (metric: RankingMetric, value: number) => {
    switch (metric) {
      case 'roiEcologique':
      case 'efficiencyCO2perEuro':
        return value.toFixed(2);
      case 'efficiencyPeoplePerEuro':
        return value.toFixed(4);
      case 'co2Saved':
        return value.toLocaleString();
      case 'beneficiaries':
        return (value / 1000).toFixed(0) + 'k';
      default:
        return value.toString();
    }
  };

  const currentRanking = rankings.find(r => r.id === selectedMetric)!;

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <Trophy className="w-8 h-8 text-yellow-400" />
          <h1 className="text-4xl font-bold">Classements Écologiques</h1>
        </div>
        <p className="text-neutral-400">Les meilleures initiatives françaises par catégorie</p>
      </div>

      {/* Ranking Tabs */}
      <div className="mb-8 grid grid-cols-2 md:grid-cols-5 gap-3">
        {rankings.map(ranking => (
          <button
            key={ranking.id}
            onClick={() => setSelectedMetric(ranking.id)}
            className={`p-4 rounded-lg border transition ${
              selectedMetric === ranking.id
                ? 'bg-neutral-800 border-neutral-700'
                : 'border-neutral-800 hover:bg-neutral-900/50'
            }`}
          >
            <div className={`${ranking.color} mb-2`}>{ranking.icon}</div>
            <div className="text-xs font-bold">{ranking.label}</div>
            <div className="text-xs text-neutral-500">{ranking.unit}</div>
          </button>
        ))}
      </div>

      {/* Current Ranking Info */}
      <div className="mb-6 bg-neutral-900 border border-neutral-800 rounded-lg p-4">
        <div className="flex items-center gap-2">
          <span className={currentRanking.color}>{currentRanking.icon}</span>
          <div>
            <h2 className="font-bold">{currentRanking.label}</h2>
            <p className="text-sm text-neutral-400">{currentRanking.unit}</p>
          </div>
        </div>
      </div>

      {/* Type Filter */}
      <div className="mb-6 flex flex-wrap gap-2">
        <button
          onClick={() => setTypeFilter('all')}
          className={`px-4 py-2 rounded-lg border transition text-sm ${
            typeFilter === 'all'
              ? 'bg-neutral-800 border-neutral-700'
              : 'border-neutral-800 hover:bg-neutral-900'
          }`}
        >
          Tous les types
        </button>
        {INITIATIVE_TYPES.map(type => (
          <button
            key={type}
            onClick={() => setTypeFilter(type)}
            className={`px-4 py-2 rounded-lg border transition text-sm ${
              typeFilter === type
                ? 'bg-neutral-800 border-neutral-700'
                : 'border-neutral-800 hover:bg-neutral-900'
            }`}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>

      {/* Rankings List */}
      <div className="space-y-3">
        {filteredAndSorted.map((initiative, index) => (
          <div
            key={initiative.id}
            className="bg-neutral-900 border border-neutral-800 rounded-lg p-4 hover:bg-neutral-800/50 transition"
          >
            <div className="flex items-start gap-4">
              {/* Rank */}
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-neutral-800 border border-neutral-700 flex items-center justify-center">
                <span className="text-2xl font-bold">
                  {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
                </span>
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-1">
                  <div>
                    <h3 className="font-bold text-base mb-1">{initiative.name}</h3>
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2 py-1 rounded text-xs font-medium border ${getTypeColor(initiative.type)}`}
                        style={{ borderColor: getTitleColor(initiative.type) }}
                      >
                        {initiative.type}
                      </span>
                      <span className="text-xs text-neutral-400">{initiative.commune}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-yellow-400">
                      {formatValue(selectedMetric, initiative[selectedMetric])}
                    </div>
                    <div className="text-xs text-neutral-500">{currentRanking.unit}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Row */}
            <div className="mt-4 grid grid-cols-4 gap-4 pt-4 border-t border-neutral-800">
              <div>
                <div className="text-xs text-neutral-500 mb-1">CO₂/an</div>
                <div className="text-sm font-mono text-green-400">{initiative.co2Saved.toLocaleString()} t</div>
              </div>
              <div>
                <div className="text-xs text-neutral-500 mb-1">Budget</div>
                <div className="text-sm font-mono text-blue-400">{(initiative.budgetInvested / 1000000).toFixed(1)} M€</div>
              </div>
              <div>
                <div className="text-xs text-neutral-500 mb-1">Bénéficiaires</div>
                <div className="text-sm font-mono text-purple-400">{(initiative.beneficiaries / 1000).toFixed(0)} k</div>
              </div>
              <div>
                <div className="text-xs text-neutral-500 mb-1">ROI</div>
                <div className="text-sm font-mono text-yellow-400">{Math.round(initiative.roiEcologique)}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredAndSorted.length === 0 && (
        <div className="text-center py-12 text-neutral-400">
          <Leaf className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>Aucune initiative trouvée pour ce filtre</p>
        </div>
      )}
    </div>
  );
}
