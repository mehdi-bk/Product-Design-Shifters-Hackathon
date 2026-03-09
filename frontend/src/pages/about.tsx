import { Database, GitBranch, Users, Shield, TrendingUp, Zap, Leaf, Droplet } from 'lucide-react';

export function About() {
  const methodologyCards = [
    {
      icon: <Database className="w-5 h-5" />,
      title: 'Sources de données',
      items: [
        '• ADEME (Agence de l\'Environnement et de la Maîtrise de l\'Énergie)',
        '• INSEE (Institut National de la Statistique)',
        '• Santé Publique France',
        '• Météo-France',
        '• data.gouv.fr',
        '• Rapports municipaux',
        '• Données open data locales'
      ]
    },
    {
      icon: <TrendingUp className="w-5 h-5" />,
      title: 'Calcul du ROI Écologique',
      items: [
        '• Formule: CO₂ Économisé / Budget Investi',
        '• Mesure l\'efficacité environnementale',
        '• En kilogrammes de CO₂ par euro',
        '• Permet la comparaison normalisée',
        '• Indicateur clé de rentabilité',
        '• Ajusté pour la durée de l\'initiative',
        '• Vérification annuelle'
      ]
    },
    {
      icon: <Shield className="w-5 h-5" />,
      title: 'Vérification des données',
      items: [
        '• Audit indépendant des métriques',
        '• Validation contre sources officielles',
        '• Reconciliation trimestrielle',
        '• Certification par experts',
        '• Traçabilité complète',
        '• Publication des méthodologies',
        '• Corrections publiques si nécessaire'
      ]
    }
  ];

  const categories = [
    {
      icon: <Zap className="w-5 h-5" />,
      name: 'Mobilité',
      color: 'bg-blue-500/10 border-blue-600',
      description: 'Transports publics, pistes cyclables, réduction des véhicules thermiques'
    },
    {
      icon: <Leaf className="w-5 h-5" />,
      name: 'Énergie',
      color: 'bg-amber-500/10 border-amber-600',
      description: 'Énergies renouvelables, rénovation thermique, efficacité énergétique'
    },
    {
      icon: <Droplet className="w-5 h-5" />,
      name: 'Eau',
      color: 'bg-cyan-500/10 border-cyan-600',
      description: 'Gestion de l\'eau, assainissement, récupération d\'eau de pluie'
    },
    {
      icon: <Database className="w-5 h-5" />,
      name: 'Biodiversité',
      color: 'bg-green-500/10 border-green-600',
      description: 'Espaces verts, protection de faune, restauration d\'écosystèmes'
    },
    {
      icon: <Users className="w-5 h-5" />,
      name: 'Déchets',
      color: 'bg-purple-500/10 border-purple-600',
      description: 'Tri sélectif, compostage, économie circulaire, réduction des déchets'
    },
    {
      icon: <GitBranch className="w-5 h-5" />,
      name: 'Sobriété',
      color: 'bg-pink-500/10 border-pink-600',
      description: 'Consommation responsable, sensibilisation, modes de vie durables'
    }
  ];

  const metrics = [
    {
      label: 'CO₂ Économisé par an',
      description: 'Réduction totale des émissions en tonnes de CO₂ équivalent',
      unit: 'tonnes/an',
      example: '45 000 t CO₂/an pour Paris'
    },
    {
      label: 'Budget Investi',
      description: 'Investissement public ou privé dans l\'initiative',
      unit: '€',
      example: '2,5 M€ pour taxe congestion'
    },
    {
      label: 'Bénéficiaires',
      description: 'Nombre de personnes affectées positivement',
      unit: 'personnes',
      example: '2,1 millions pour initiatives Paris'
    },
    {
      label: 'ROI Écologique',
      description: 'Efficacité = CO₂ économisé / € investi',
      unit: 'kg CO₂/€',
      example: '18 kg CO₂ économisés par € investi'
    },
    {
      label: 'Durée',
      description: 'Période de mise en œuvre et effet durable',
      unit: 'années',
      example: '10 ans pour projets structurants'
    },
    {
      label: 'Statut',
      description: 'Phase de l\'initiative (planifiée, en cours, complétée)',
      unit: 'catégorie',
      example: 'Active / Planned / Completed'
    }
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 p-6">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold mb-2">Méthodologie CarbonAlert</h1>
          <p className="text-neutral-400">Transparence et rigueur scientifique pour mesurer l'impact environnemental</p>
        </div>

        {/* Mission */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4">Mission</h2>
          <div className="text-sm text-neutral-300 space-y-3 leading-relaxed">
            <p>
              <strong>CarbonAlert</strong> est un observatoire citoyen de la performance environnementale des communes françaises. 
              Notre mission est de rendre accessible et compréhensible l'impact environnemental des politiques 
              locales avant les élections municipales de 2026.
            </p>
            <p>
              Cette plateforme s'inscrit dans une démarche de civic-tech au service de l'intérêt général. 
              Elle vise à outiller citoyens, journalistes et décideurs publics avec des données fiables 
              et scientifiquement vérifiées.
            </p>
            <p>
              En mettant en lumière les initiatives écologiques concrètes, nous permettons aux électeurs 
              de prendre des décisions éclairées basées sur les faits et les résultats, pas sur les promesses.
            </p>
          </div>
        </div>

        {/* Categories */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Catégories d'initiatives</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {categories.map((cat, idx) => (
              <div key={idx} className={`border rounded-lg p-4 ${cat.color}`}>
                <div className="flex items-start gap-3">
                  <div className="text-blue-400 mt-1">{cat.icon}</div>
                  <div className="flex-1">
                    <h3 className="font-bold mb-1">{cat.name}</h3>
                    <p className="text-xs text-neutral-300">{cat.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Metrics */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Métriques clés</h2>
          <div className="space-y-3">
            {metrics.map((metric, idx) => (
              <div key={idx} className="bg-neutral-900 border border-neutral-800 rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-bold text-base">{metric.label}</h3>
                    <p className="text-xs text-neutral-400 mt-1">{metric.description}</p>
                  </div>
                  <span className="text-xs font-mono text-neutral-500 bg-neutral-800 px-2 py-1 rounded">
                    {metric.unit}
                  </span>
                </div>
                <div className="text-xs text-neutral-500">
                  <strong>Exemple:</strong> {metric.example}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Methodology Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {methodologyCards.map((card, idx) => (
            <div key={idx} className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-blue-600/20 border border-blue-600/40 flex items-center justify-center text-blue-400">
                  {card.icon}
                </div>
                <h3 className="text-sm font-bold text-neutral-100">{card.title}</h3>
              </div>
              <ul className="text-sm text-neutral-400 space-y-2">
                {card.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Calculation Example */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4">Exemple de calcul: Taxe Congestion Paris</h2>
          <div className="space-y-4 text-sm">
            <div className="grid grid-cols-2 gap-4 bg-neutral-800/30 p-4 rounded">
              <div>
                <div className="text-neutral-400 mb-1">CO₂ Économisé/an</div>
                <div className="text-2xl font-bold text-green-400">45 000 t</div>
              </div>
              <div>
                <div className="text-neutral-400 mb-1">Budget Investi</div>
                <div className="text-2xl font-bold text-blue-400">2,5 M€</div>
              </div>
            </div>
            <div className="bg-neutral-800/30 p-4 rounded">
              <div className="text-neutral-400 mb-2">Calcul du ROI:</div>
              <div className="font-mono text-yellow-400">
                45 000 000 kg ÷ 2 500 000 € = 18 kg CO₂/€
              </div>
              <div className="text-xs text-neutral-400 mt-2">
                Pour chaque euro investi, 18 kg de CO₂ sont économisés
              </div>
            </div>
          </div>
        </div>

        {/* Limitations */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4">Limitations & Transparence</h2>
          <div className="text-sm text-neutral-300 space-y-3">
            <p>
              <strong>Scope 3 inclus:</strong> Nos calculs incluent les émissions indirectes (Scope 3) 
              pour une vue holistique du cycle de vie.
            </p>
            <p>
              <strong>Données approximatives:</strong> Certains chiffres d'impact sont des estimations 
              basées sur des études nationales, avec écarts possibles localement.
            </p>
            <p>
              <strong>Dynamique des données:</strong> Les initiatives évoluent. Nous mettons à jour 
              les données trimestriellement avec publication du changelog.
            </p>
            <p>
              <strong>Biais possibles:</strong> Les communes proactives publient plus de données. 
              CarbonAlert aide à identifier ces asymétries informelles.
            </p>
          </div>
        </div>

        {/* Contributing */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4">Contribuer à CarbonAlert</h2>
          <div className="text-sm text-neutral-300 space-y-3">
            <p>
              Si vous représentez une commune ou avez des données d'initiatives environnementales à ajouter,
              contactez-nous pour une vérification et intégration dans notre base.
            </p>
            <p>
              Nous acceptons aussi les corrections : si vous identifiez une erreur, 
              signalez-la via email avec documentation à l'appui.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center text-xs text-neutral-500 py-6 border-t border-neutral-800">
          <p>Dernière mise à jour: Janvier 2026 | Hackathon EPITECH 2026</p>
          <p>CarbonAlert - Mesurer, visualiser, comparer les actions écologiques</p>
        </div>
      </div>
    </div>
  );
}
