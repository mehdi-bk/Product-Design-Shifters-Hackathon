// Environmental initiatives data for French communes
// Structured to enable comparison of actions and their ecological impact

export type InitiativeType = 'mobilité' | 'énergie' | 'biodiversité' | 'déchets' | 'sobriété' | 'eau';

export const INITIATIVE_TYPES: InitiativeType[] = ['mobilité', 'énergie', 'biodiversité', 'déchets', 'sobriété', 'eau'];

export interface Initiative {
  id: string;
  name: string;
  description: string;
  commune: string;
  region: string;
  type: InitiativeType;
  
  // Impact metrics
  co2Saved: number;              // tonnes/an
  budgetInvested: number;        // euros
  beneficiaries: number;         // nombre de personnes impactées
  startDate: string;             // YYYY-MM-DD
  duration: number;              // années
  
  // Calculated efficiency metrics
  efficiencyCO2perEuro: number;  // kg CO2/€
  efficiencyPeoplePerEuro: number; // personnes/€
  roiEcologique: number;         // CO2 saved / budget (kg/€)
  
  status: 'active' | 'planned' | 'completed';
  source: string;                // où vient l'info
  imageUrl?: string;
  website?: string;
}

export const initiatives: Initiative[] = [
  // MOBILITÉ - Paris
  {
    id: 'velib-expansion',
    name: 'Expansion Vélib - 5000 vélos supplémentaires',
    description: 'Ajout de 5000 vélos électriques et classiques pour réduire les trajets en voiture',
    commune: 'Paris',
    region: 'Île-de-France',
    type: 'mobilité',
    co2Saved: 8500,
    budgetInvested: 15000000,
    beneficiaries: 450000,
    startDate: '2024-01-15',
    duration: 10,
    efficiencyCO2perEuro: 0.567,
    efficiencyPeoplePerEuro: 0.03,
    roiEcologique: 567,
    status: 'active',
    source: 'RATP Official Data',
  },
  {
    id: 'paris-congestion-tax',
    name: 'Taxe congestion - Zone à circulation restreinte',
    description: 'Impôt de 15€ pour les voitures polluantes en zone urbaine',
    commune: 'Paris',
    region: 'Île-de-France',
    type: 'mobilité',
    co2Saved: 45000,
    budgetInvested: 2500000,
    beneficiaries: 2100000,
    startDate: '2023-06-01',
    duration: 15,
    efficiencyCO2perEuro: 18.0,
    efficiencyPeoplePerEuro: 0.84,
    roiEcologique: 18000,
    status: 'active',
    source: 'Mairie de Paris',
  },

  // ÉNERGIE - Lyon
  {
    id: 'lyon-solar-roofs',
    name: 'Programme Toits Solaires - 500 panneaux sur bâtiments publics',
    description: 'Installation de panneaux solaires sur écoles, mairies et équipements municipaux',
    commune: 'Lyon',
    region: 'Auvergne-Rhône-Alpes',
    type: 'énergie',
    co2Saved: 3200,
    budgetInvested: 8500000,
    beneficiaries: 280000,
    startDate: '2023-03-10',
    duration: 25,
    efficiencyCO2perEuro: 0.376,
    efficiencyPeoplePerEuro: 0.033,
    roiEcologique: 376,
    status: 'active',
    source: 'Métropole de Lyon',
  },
  {
    id: 'lyon-energy-renovation',
    name: 'Rénovation thermique de 200 logements sociaux',
    description: 'Isolation renforcée, changement de chauffage pour réduire la consommation énergétique',
    commune: 'Lyon',
    region: 'Auvergne-Rhône-Alpes',
    type: 'énergie',
    co2Saved: 12000,
    budgetInvested: 18000000,
    beneficiaries: 550,
    startDate: '2022-09-01',
    duration: 20,
    efficiencyCO2perEuro: 0.667,
    efficiencyPeoplePerEuro: 0.00003,
    roiEcologique: 667,
    status: 'active',
    source: 'Habitat et Territoires',
  },

  // BIODIVERSITÉ - Marseille
  {
    id: 'marseille-marine-protected',
    name: 'Zone marine protégée - 8000 hectares',
    description: 'Création d\'une réserve marine pour protéger les écosystèmes côtiers',
    commune: 'Marseille',
    region: 'Provence-Alpes-Côte d\'Azur',
    type: 'biodiversité',
    co2Saved: 2500,
    budgetInvested: 5200000,
    beneficiaries: 850000,
    startDate: '2023-01-01',
    duration: 50,
    efficiencyCO2perEuro: 0.481,
    efficiencyPeoplePerEuro: 0.163,
    roiEcologique: 481,
    status: 'active',
    source: 'Parc national des Calanques',
  },
  {
    id: 'marseille-urban-forest',
    name: 'Forêt urbaine - 10000 arbres en 3 ans',
    description: 'Plantation massive d\'arbres dans la ville pour améliorer la qualité de l\'air et la biodiversité',
    commune: 'Marseille',
    region: 'Provence-Alpes-Côte d\'Azur',
    type: 'biodiversité',
    co2Saved: 1850,
    budgetInvested: 4500000,
    beneficiaries: 867000,
    startDate: '2024-01-15',
    duration: 30,
    efficiencyCO2perEuro: 0.411,
    efficiencyPeoplePerEuro: 0.193,
    roiEcologique: 411,
    status: 'active',
    source: 'Ville de Marseille',
  },

  // DÉCHETS - Toulouse
  {
    id: 'toulouse-zero-waste',
    name: 'Programme Zéro Déchet - Réduction 50% en 5 ans',
    description: 'Mise en place du tri sélectif avancé et réduction de l\'envoi en décharge',
    commune: 'Toulouse',
    region: 'Occitanie',
    type: 'déchets',
    co2Saved: 28000,
    budgetInvested: 12000000,
    beneficiaries: 479553,
    startDate: '2021-01-01',
    duration: 20,
    efficiencyCO2perEuro: 2.333,
    efficiencyPeoplePerEuro: 0.04,
    roiEcologique: 2333,
    status: 'active',
    source: 'Métropole Toulouse',
  },
  {
    id: 'toulouse-compost-hubs',
    name: 'Composteurs communautaires - 150 sites',
    description: 'Installation de points de compostage dans chaque quartier',
    commune: 'Toulouse',
    region: 'Occitanie',
    type: 'déchets',
    co2Saved: 3500,
    budgetInvested: 1800000,
    beneficiaries: 350000,
    startDate: '2023-06-01',
    duration: 15,
    efficiencyCO2perEuro: 1.944,
    efficiencyPeoplePerEuro: 0.194,
    roiEcologique: 1944,
    status: 'active',
    source: 'Agence Bio Toulouse',
  },

  // SOBRIÉTÉ - Nice
  {
    id: 'nice-water-conservation',
    name: 'Programme d\'économie d\'eau - Réduction 25%',
    description: 'Détection des fuites, installation de réducteurs de débit, sensibilisation',
    commune: 'Nice',
    region: 'Provence-Alpes-Côte d\'Azur',
    type: 'sobriété',
    co2Saved: 1200,
    budgetInvested: 3500000,
    beneficiaries: 340017,
    startDate: '2022-06-01',
    duration: 20,
    efficiencyCO2perEuro: 0.343,
    efficiencyPeoplePerEuro: 0.097,
    roiEcologique: 343,
    status: 'active',
    source: 'Côte d\'Azur Environnement',
  },
  {
    id: 'nice-public-lighting',
    name: 'Éclairage public LED - 8000 luminaires',
    description: 'Remplacement des anciens lampadaires par des LED connectées',
    commune: 'Nice',
    region: 'Provence-Alpes-Côte d\'Azur',
    type: 'sobriété',
    co2Saved: 4100,
    budgetInvested: 6200000,
    beneficiaries: 340017,
    startDate: '2023-01-01',
    duration: 25,
    efficiencyCO2perEuro: 0.661,
    efficiencyPeoplePerEuro: 0.055,
    roiEcologique: 661,
    status: 'active',
    source: 'Ville de Nice',
  },

  // MOBILITÉ - Nantes
  {
    id: 'nantes-tramway-extension',
    name: 'Extension tramway - 12 km de ligne supplémentaire',
    description: 'Prolongement du réseau de tramway vers les zones résidentielles',
    commune: 'Nantes',
    region: 'Pays de la Loire',
    type: 'mobilité',
    co2Saved: 35000,
    budgetInvested: 280000000,
    beneficiaries: 400000,
    startDate: '2022-01-01',
    duration: 50,
    efficiencyCO2perEuro: 0.125,
    efficiencyPeoplePerEuro: 0.0014,
    roiEcologique: 125,
    status: 'active',
    source: 'Nantes Métropole',
  },
  {
    id: 'nantes-bike-sharing',
    name: 'Bicloo+ - 3000 vélos en libre-service',
    description: 'Réseau de location de vélos couvrant 70% de la métropole',
    commune: 'Nantes',
    region: 'Pays de la Loire',
    type: 'mobilité',
    co2Saved: 5200,
    budgetInvested: 8900000,
    beneficiaries: 380000,
    startDate: '2023-04-01',
    duration: 15,
    efficiencyCO2perEuro: 0.584,
    efficiencyPeoplePerEuro: 0.043,
    roiEcologique: 584,
    status: 'active',
    source: 'Nantes Métropole',
  },

  // ÉNERGIE - Bordeaux
  {
    id: 'bordeaux-district-heating',
    name: 'Chauffage urbain connecté - 2500 bâtiments',
    description: 'Réseau de chaleur utilisant les déchets et géothermie pour chauffer les bâtiments',
    commune: 'Bordeaux',
    region: 'Nouvelle-Aquitaine',
    type: 'énergie',
    co2Saved: 18000,
    budgetInvested: 45000000,
    beneficiaries: 250000,
    startDate: '2020-01-01',
    duration: 40,
    efficiencyCO2perEuro: 0.4,
    efficiencyPeoplePerEuro: 0.0056,
    roiEcologique: 400,
    status: 'active',
    source: 'Bordeaux Métropole',
  },
  {
    id: 'bordeaux-wind-park',
    name: 'Parc éolien périurbain - 15 turbines',
    description: 'Production d\'électricité renouvelable pour 25000 foyers',
    commune: 'Bordeaux',
    region: 'Nouvelle-Aquitaine',
    type: 'énergie',
    co2Saved: 42000,
    budgetInvested: 55000000,
    beneficiaries: 80000,
    startDate: '2019-06-01',
    duration: 50,
    efficiencyCO2perEuro: 0.764,
    efficiencyPeoplePerEuro: 0.0015,
    roiEcologique: 764,
    status: 'active',
    source: 'Enercoop Aquitaine',
  },

  // BIODIVERSITÉ - Lille
  {
    id: 'lille-citizen-garden',
    name: 'Jardins participatifs - 50 sites de jardinage urbain',
    description: 'Espaces de jardinage communautaire pour sensibiliser à l\'agriculture urbaine',
    commune: 'Lille',
    region: 'Hauts-de-France',
    type: 'biodiversité',
    co2Saved: 850,
    budgetInvested: 2200000,
    beneficiaries: 42000,
    startDate: '2023-03-01',
    duration: 20,
    efficiencyCO2perEuro: 0.386,
    efficiencyPeoplePerEuro: 0.019,
    roiEcologique: 386,
    status: 'active',
    source: 'Lille Métropole Écologie',
  },
  {
    id: 'lille-bee-corridors',
    name: 'Corridors écologiques pour les abeilles',
    description: 'Création de passages sécurisés pour la pollinisation en milieu urbain',
    commune: 'Lille',
    region: 'Hauts-de-France',
    type: 'biodiversité',
    co2Saved: 450,
    budgetInvested: 950000,
    beneficiaries: 235000,
    startDate: '2024-01-01',
    duration: 30,
    efficiencyCO2perEuro: 0.474,
    efficiencyPeoplePerEuro: 0.247,
    roiEcologique: 474,
    status: 'planned',
    source: 'Collectif Pollinisateurs Lille',
  },

  // DÉCHETS - Strasbourg
  {
    id: 'strasbourg-plastic-ban',
    name: 'Interdiction plastique single-use - 100% composable',
    description: 'Élimination totale des plastiques à usage unique dans les bâtiments publics',
    commune: 'Strasbourg',
    region: 'Grand Est',
    type: 'déchets',
    co2Saved: 2100,
    budgetInvested: 1200000,
    beneficiaries: 280000,
    startDate: '2023-01-01',
    duration: 25,
    efficiencyCO2perEuro: 1.75,
    efficiencyPeoplePerEuro: 0.233,
    roiEcologique: 1750,
    status: 'active',
    source: 'Eurométropole de Strasbourg',
  },

  // SOBRIÉTÉ - Grenoble
  {
    id: 'grenoble-smart-buildings',
    name: 'Bâtiments intelligents - 80 sites avec capteurs IoT',
    description: 'Gestion automatisée des consommations énergétiques via intelligence artificielle',
    commune: 'Grenoble',
    region: 'Auvergne-Rhône-Alpes',
    type: 'sobriété',
    co2Saved: 8900,
    budgetInvested: 15000000,
    beneficiaries: 160000,
    startDate: '2023-06-01',
    duration: 20,
    efficiencyCO2perEuro: 0.593,
    efficiencyPeoplePerEuro: 0.011,
    roiEcologique: 593,
    status: 'active',
    source: 'Grenoble Alpes Métropole',
  },

  // MOBILITÉ - Montpellier
  {
    id: 'montpellier-car-sharing',
    name: 'Autopartage électrique - 500 véhicules',
    description: 'Service d\'autopartage avec 100% de véhicules électriques',
    commune: 'Montpellier',
    region: 'Occitanie',
    type: 'mobilité',
    co2Saved: 6800,
    budgetInvested: 12500000,
    beneficiaries: 95000,
    startDate: '2023-09-01',
    duration: 20,
    efficiencyCO2perEuro: 0.544,
    efficiencyPeoplePerEuro: 0.0076,
    roiEcologique: 544,
    status: 'active',
    source: 'Montpellier Méditerranée Métropole',
  },

  // ÉNERGIE - Rennes
  {
    id: 'rennes-biomass-heating',
    name: 'Chaufferie biomasse - 8000 tonnes bois/an',
    description: 'Unité de chauffe alimentée par du bois de récupération et déchets forestiers',
    commune: 'Rennes',
    region: 'Bretagne',
    type: 'énergie',
    co2Saved: 12000,
    budgetInvested: 8500000,
    beneficiaries: 125000,
    startDate: '2022-03-01',
    duration: 30,
    efficiencyCO2perEuro: 1.412,
    efficiencyPeoplePerEuro: 0.015,
    roiEcologique: 1412,
    status: 'active',
    source: 'Rennes Métropole',
  },

  // BIODIVERSITÉ - Toulouse (second one)
  {
    id: 'toulouse-wetland-restoration',
    name: 'Restauration de zones humides - 250 hectares',
    description: 'Récréation d\'écosystèmes de zones humides pour biodiversité et filtration eau',
    commune: 'Toulouse',
    region: 'Occitanie',
    type: 'biodiversité',
    co2Saved: 3800,
    budgetInvested: 4200000,
    beneficiaries: 280000,
    startDate: '2022-09-01',
    duration: 40,
    efficiencyCO2perEuro: 0.905,
    efficiencyPeoplePerEuro: 0.067,
    roiEcologique: 905,
    status: 'active',
    source: 'Conservatoire Espaces Naturels',
  },

  // SOBRIÉTÉ - Angers
  {
    id: 'angers-citizen-energy',
    name: 'Coopérative énergétique citoyenne',
    description: 'Production collective d\'énergie renouvelable avec participation des habitants',
    commune: 'Angers',
    region: 'Pays de la Loire',
    type: 'sobriété',
    co2Saved: 2400,
    budgetInvested: 3100000,
    beneficiaries: 42000,
    startDate: '2023-01-01',
    duration: 30,
    efficiencyCO2perEuro: 0.774,
    efficiencyPeoplePerEuro: 0.0135,
    roiEcologique: 774,
    status: 'active',
    source: 'Angers Loire Métropole',
  },

  // DÉCHETS - Le Havre
  {
    id: 'havre-recycling-center',
    name: 'Centre de tri ultra-moderne - Capacité 40 000 t/an',
    description: 'Installation de tri de dernière génération avec tri optique et IA',
    commune: 'Le Havre',
    region: 'Normandie',
    type: 'déchets',
    co2Saved: 18500,
    budgetInvested: 22000000,
    beneficiaries: 195000,
    startDate: '2023-04-01',
    duration: 25,
    efficiencyCO2perEuro: 0.841,
    efficiencyPeoplePerEuro: 0.0089,
    roiEcologique: 841,
    status: 'active',
    source: 'Gaz et Eaux Le Havre',
  },
];

export function getInitiativesByCommune(commune: string): Initiative[] {
  return initiatives.filter(init => init.commune === commune);
}

export function getInitiativesByType(type: InitiativeType): Initiative[] {
  return initiatives.filter(init => init.type === type);
}

export function getInitiativesByRegion(region: string): Initiative[] {
  return initiatives.filter(init => init.region === region);
}

export function getRankedByEfficiency(): Initiative[] {
  return [...initiatives].sort((a, b) => b.roiEcologique - a.roiEcologique);
}

export function getRankedByCO2Impact(): Initiative[] {
  return [...initiatives].sort((a, b) => b.co2Saved - a.co2Saved);
}

export function getRankedByBeneficiaries(): Initiative[] {
  return [...initiatives].sort((a, b) => b.beneficiaries - a.beneficiaries);
}

export function filterInitiatives(params: {
  type?: InitiativeType;
  region?: string;
  commune?: string;
  minEfficiency?: number;
  minCO2?: number;
  minBudget?: number;
  maxBudget?: number;
  status?: 'active' | 'planned' | 'completed';
}): Initiative[] {
  return initiatives.filter(init => {
    if (params.type && init.type !== params.type) return false;
    if (params.region && init.region !== params.region) return false;
    if (params.commune && init.commune !== params.commune) return false;
    if (params.minEfficiency && init.roiEcologique < params.minEfficiency) return false;
    if (params.minCO2 && init.co2Saved < params.minCO2) return false;
    if (params.minBudget && init.budgetInvested < params.minBudget) return false;
    if (params.maxBudget && init.budgetInvested > params.maxBudget) return false;
    if (params.status && init.status !== params.status) return false;
    return true;
  });
}
