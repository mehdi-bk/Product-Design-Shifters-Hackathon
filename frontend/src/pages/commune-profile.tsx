import { ArrowLeft, AlertTriangle, Droplet, Thermometer, Wind } from 'lucide-react';
import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { getScoreColor, getScoreLabel, Commune, fetchCommunes } from '@/data/data';

interface CommuneProfileProps {
  communeId: string;
  onBack: () => void;
}

export function CommuneProfile({ communeId, onBack }: CommuneProfileProps) {
  const [commune, setCommune] = useState<Commune | undefined>(undefined);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCommunes()
      .then((list) => list.find((c) => c.id === communeId))
      .then(setCommune)
      .finally(() => setLoading(false));
  }, [communeId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-neutral-400">Chargement...</div>
      </div>
    );
  }

  if (!commune) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-neutral-400">Commune non trouvée</div>
      </div>
    );
  }

  const scoreColor = getScoreColor(commune.environmentalScore);
  const scoreLabel = getScoreLabel(commune.environmentalScore);

  const scoreColorClass = 
    scoreColor === 'good' ? 'text-green-500 border-green-600/40 bg-green-600/10' :
    scoreColor === 'medium' ? 'text-orange-500 border-orange-600/40 bg-orange-600/10' :
    'text-red-500 border-red-600/40 bg-red-600/10';

  // Mock time series data for trends
  const trendData = [
    { month: 'Jan', score: commune.environmentalScore - 8 },
    { month: 'Fév', score: commune.environmentalScore - 6 },
    { month: 'Mar', score: commune.environmentalScore - 4 },
    { month: 'Avr', score: commune.environmentalScore - 2 },
    { month: 'Mai', score: commune.environmentalScore },
  ];

  const indicatorData = [
    { name: 'Qualité air', value: 100 - commune.airQuality * 3 },
    { name: 'Énergie', value: Math.max(0, 100 - (commune.energyConsumption / 50)) },
    { name: 'Eau', value: 100 - commune.waterStress },
    { name: 'Chaleur', value: Math.max(0, 100 - commune.heatExposure * 1.5) },
  ];

  return (
    <div className="h-[calc(100vh-4rem)] overflow-y-auto bg-neutral-950">
      <div className="max-w-6xl mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 rounded-sm border border-neutral-800 text-neutral-400 hover:text-neutral-200 hover:bg-neutral-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl text-neutral-100">{commune.name}</h1>
            <p className="text-sm text-neutral-400">{commune.region} • {commune.population.toLocaleString('fr-FR')} habitants</p>
          </div>
        </div>

        {/* Score Card */}
        <div className={`border rounded-sm p-6 ${scoreColorClass}`}>
          <div className="flex items-start justify-between">
            <div>
              <div className="text-sm text-neutral-400 mb-2">Score environnemental global</div>
              <div className="text-5xl font-mono mb-2">{commune.environmentalScore}<span className="text-2xl text-neutral-400">/100</span></div>
              <div className="text-sm">{scoreLabel}</div>
            </div>
            <div className={`px-3 py-1 rounded-sm border text-xs ${scoreColorClass}`}>
              {scoreLabel}
            </div>
          </div>
        </div>

        {/* Indicators Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-neutral-900 border border-neutral-800 rounded-sm p-4">
            <div className="flex items-center gap-2 mb-3">
              <Wind className="w-4 h-4 text-blue-400" />
              <div className="text-xs text-neutral-400">Qualité de l'air</div>
            </div>
            <div className="text-2xl text-neutral-100 font-mono mb-1">{commune.airQuality}</div>
            <div className="text-xs text-neutral-500">PM2.5 µg/m³</div>
          </div>

          <div className="bg-neutral-900 border border-neutral-800 rounded-sm p-4">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-4 h-4 text-yellow-400" />
              <div className="text-xs text-neutral-400">Consommation énergie</div>
            </div>
            <div className="text-2xl text-neutral-100 font-mono mb-1">{commune.energyConsumption}</div>
            <div className="text-xs text-neutral-500">kWh/habitant/an</div>
          </div>

          <div className="bg-neutral-900 border border-neutral-800 rounded-sm p-4">
            <div className="flex items-center gap-2 mb-3">
              <Droplet className="w-4 h-4 text-cyan-400" />
              <div className="text-xs text-neutral-400">Stress hydrique</div>
            </div>
            <div className="text-2xl text-neutral-100 font-mono mb-1">{commune.waterStress}<span className="text-sm text-neutral-400">/100</span></div>
            <div className="text-xs text-neutral-500">Indice de stress</div>
          </div>

          <div className="bg-neutral-900 border border-neutral-800 rounded-sm p-4">
            <div className="flex items-center gap-2 mb-3">
              <Thermometer className="w-4 h-4 text-red-400" />
              <div className="text-xs text-neutral-400">Exposition chaleur</div>
            </div>
            <div className="text-2xl text-neutral-100 font-mono mb-1">{commune.heatExposure}</div>
            <div className="text-xs text-neutral-500">jours &gt;30°C/an</div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-neutral-900 border border-neutral-800 rounded-sm p-6">
            <h3 className="text-sm text-neutral-400 mb-4">Évolution du score</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
                <XAxis dataKey="month" stroke="#737373" style={{ fontSize: '12px' }} />
                <YAxis stroke="#737373" style={{ fontSize: '12px' }} domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#171717', 
                    border: '1px solid #404040',
                    borderRadius: '4px',
                    fontSize: '12px'
                  }}
                />
                <Line type="monotone" dataKey="score" stroke="#22c55e" strokeWidth={2} dot={{ fill: '#22c55e', r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-neutral-900 border border-neutral-800 rounded-sm p-6">
            <h3 className="text-sm text-neutral-400 mb-4">Détail par indicateur</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={indicatorData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
                <XAxis type="number" stroke="#737373" style={{ fontSize: '12px' }} domain={[0, 100]} />
                <YAxis dataKey="name" type="category" stroke="#737373" style={{ fontSize: '12px' }} width={80} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#171717', 
                    border: '1px solid #404040',
                    borderRadius: '4px',
                    fontSize: '12px'
                  }}
                />
                <Bar dataKey="value" fill="#22c55e" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Methodology Note */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-sm p-4">
          <p className="text-xs text-neutral-400 leading-relaxed">
            <strong className="text-neutral-300">Note méthodologique :</strong> Le score environnemental global est calculé 
            à partir de 4 indicateurs principaux pondérés selon leur impact sur la santé publique et l'environnement. 
            Les données proviennent de sources officielles (ADEME, INSEE, Santé Publique France) et sont actualisées mensuellement.
          </p>
        </div>
      </div>
    </div>
  );
}