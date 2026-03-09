# CarbonAlert - French Environmental Dashboard

## 📋 Project Overview

**CarbonAlert** is a comprehensive environmental monitoring dashboard for French communes. It provides real-time insights into environmental performance across French territories using interactive mapping, comparative analysis, and detailed commune profiles. The application combines a modern React frontend with a Node.js/Express backend to deliver a seamless experience for tracking carbon footprints and environmental sustainability metrics.

---

## 🎯 Key Features

### 1. **Interactive French Territory Map**
- **Technology**: Leaflet.js with OpenStreetMap tiles
- **Scope**: Restricted to French territory boundaries (42.3°N-51°N latitude, -5.3°E-8.3°E longitude)
- **Functionality**: 
  - Zoom and pan across France
  - Color-coded commune markers based on environmental score
  - Clickable markers with detailed popups
  - Real-time commune selection for detailed analysis

### 2. **Environmental Scoring System**
Communes are evaluated on a 0-100 scale with three categories:
- **🟢 Good (75-100)**: Excellent environmental performance
- **🟠 Medium (50-74)**: Moderate environmental concerns
- **🔴 Critical (<50)**: Severe environmental issues

### 3. **Multi-View Dashboard**
- **Map View**: Geospatial visualization with statistics
- **Commune Profile**: Detailed environmental metrics for individual communes
- **Comparison Tool**: Side-by-side comparison of communes
- **Rankings**: Leaderboard of communes sorted by environmental score
- **About**: Project information and documentation

### 4. **Statistical Aggregation**
National-level metrics displayed in real-time:
- Total communes analyzed
- Average environmental score
- Distribution breakdown (Good/Medium/Critical)
- Citizen reports count

---

## 🏗️ Architecture

### Frontend Stack
```
React 18.3.1 + TypeScript
├── UI Framework: Radix UI Components
├── Styling: TailwindCSS 4.1.12
├── Mapping: Leaflet.js + React Leaflet
├── State Management: React Hooks (useState, useEffect)
├── Build Tool: Vite 6.3.5
└── Icons: Lucide React
```

### Backend Stack
```
Node.js + Express.js
├── Server Port: 3000 (configurable via PORT env var)
├── Routes: Modular route handlers
├── API Format: JSON/REST
└── Bike Data: External API integration (bike-sharing info)
```

### Data Flow
```
Browser Request
    ↓
Frontend (React/Vite)
    ↓
Backend API (Express) - Port 3000
    ↓
Mock Data / External APIs
    ↓
JSON Response
    ↓
UI Rendering (with Leaflet Map)
```

---

## 📁 Project Structure

```
CarbonAlert/
├── frontend/                    # React + Vite application
│   ├── src/
│   │   ├── main.tsx            # React root entry point
│   │   ├── app/
│   │   │   ├── App.tsx         # Main application component
│   │   │   ├── components/
│   │   │   │   ├── navigation.tsx    # Navigation menu
│   │   │   │   ├── figma/            # Design system components
│   │   │   │   └── ui/               # Radix UI components (30+ components)
│   │   │   └── layouts/              # Layout components
│   │   ├── pages/
│   │   │   ├── map-view.tsx    # **Leaflet map integration**
│   │   │   ├── commune-profile.tsx
│   │   │   ├── commune-comparison.tsx
│   │   │   ├── rankings.tsx
│   │   │   └── about.tsx
│   │   ├── services/
│   │   │   └── communeService.ts    # API client with fallback logic
│   │   ├── data/
│   │   │   └── mock-data.ts        # 36+ French communes data
│   │   └── styles/
│   │       ├── index.css          # Main styles (Leaflet + base)
│   │       ├── tailwind.css       # TailwindCSS config
│   │       ├── theme.css          # Dark theme
│   │       ├── fonts.css          # Typography
│   │       └── leaflet.css        # Leaflet overrides
│   ├── index.html              # HTML entry point
│   ├── vite.config.ts          # Vite configuration
│   ├── tsconfig.json           # TypeScript config
│   ├── package.json            # Dependencies (296 packages)
│   └── postcss.config.mjs      # PostCSS configuration
│
├── backend/                     # Express API server
│   ├── index.js               # Server entry point (port 3000)
│   ├── package.json           # Backend dependencies
│   ├── routes/
│   │   ├── index.js          # Route aggregator
│   │   └── bike.js           # Bike-sharing data endpoint
│   └── README.md             # Backend documentation
│
└── README.md                  # Quick start guide
```

---

## 🔌 API Endpoints

### Frontend → Backend Communication

**Base URL**: `http://localhost:3000/api`

#### 1. **Communes Endpoint** (Mock Implementation)
```
GET /api/communes
```
**Purpose**: Fetch all communes with environmental data
**Response Format**:
```json
[
  {
    "id": "paris",
    "name": "Paris",
    "region": "Île-de-France",
    "population": 2161000,
    "latitude": 48.8566,
    "longitude": 2.3522,
    "environmentalScore": 68,
    "airQuality": 18.5,
    "energyConsumption": 4200,
    "waterStress": 45,
    "heatExposure": 28,
    "mediaReports": 142,
    "citizenReports": 89
  }
]
```

#### 2. **Bike Data Endpoint**
```
GET /api/bike/:city
```
**Purpose**: Fetch bike-sharing data for a specific city
**Example**: `/api/bike/paris`

### API Fallback Mechanism
When the backend is unavailable, the frontend automatically:
1. Catches the connection error (3-second timeout)
2. Logs a warning to console
3. Falls back to mock data from `src/data/mock-data.ts`
4. Renders UI seamlessly without user-visible errors

---

## 🗺️ Leaflet Map Integration

### Map Initialization
**File**: `src/pages/map-view.tsx`

**Key Parameters**:
```typescript
// France-centered view
const FRANCE_CENTER = [46.2276, 2.2137];
const FRANCE_BOUNDS = [[42.3, -5.3], [51.0, 8.3]];

// Map setup
const map = L.map('map-container').setView(FRANCE_CENTER, 6);
map.setMaxBounds(FRANCE_BOUNDS);  // Restrict panning
```

### Marker System
**Color Coding** (via custom divIcon):
- Green (#22c55e): Score ≥ 75 (Good)
- Orange (#f97316): Score 50-74 (Medium)
- Red (#ef4444): Score < 50 (Critical)

**Interactive Features**:
- Clickable markers open popups with commune info
- "Voir détails" button triggers profile view
- Hover effects for enhanced UX

### Tile Layer
```javascript
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors',
  opacity: 0.8
}).addTo(map);
```

---

## 🔧 Installation & Setup

### Prerequisites
- Node.js 18+
- npm 9+
- Modern web browser

### Frontend Setup
```bash
cd frontend
npm install --legacy-peer-deps
npm run dev
```
**Access**: `http://localhost:5175/`

### Backend Setup
```bash
cd backend
npm install
npm start
```
**Runs on**: `http://localhost:3000`

### Environment Configuration
Frontend automatically handles:
- API unavailability (uses mock data)
- Port conflicts (Vite auto-selects 5173, 5174, 5175, etc.)
- Dark mode (enforced for eco-responsibility theme)

---

## 📊 Data Model

### Commune Interface
```typescript
interface Commune {
  id: string;                    // Unique identifier
  name: string;                  // Commune name
  region: string;               // French region
  population: number;           // Inhabitants count
  latitude: number;             // GPS coordinates
  longitude: number;            // GPS coordinates
  environmentalScore: number;   // 0-100 scale
  airQuality: number;          // PM2.5 index
  energyConsumption: number;   // kWh per capita
  waterStress: number;         // 0-100 scale
  heatExposure: number;        // Days/year > 30°C
  mediaReports: number;        // Media coverage count
  citizenReports: number;      // Citizen submissions
}
```

### Mock Data Coverage
- **36 French communes** pre-loaded
- **Covers all regions**: From Paris to Marseille
- **Realistic metrics** based on environmental indicators
- **Fallback data** ensures app functionality without backend

---

## 🎨 Styling Architecture

### Tailwind CSS
- **Utility-first approach** for rapid UI development
- **Dark theme** (neutral-950 background) by default
- **Responsive design** with mobile-first breakpoints
- **Custom configuration** in `tailwind.config.js`

### Leaflet Customization
```css
.leaflet-container {
  background: #1a1a1a;          /* Dark background */
  filter: grayscale(50%);        /* Subtle grayscale effect */
}

.leaflet-tile {
  filter: brightness(0.8) contrast(1.2);  /* Dark theme adjustment */
}
```

### Component System (Radix UI)
- **30+ pre-built components** (buttons, dialogs, accordions, etc.)
- **Accessible by default** (WCAG compliant)
- **Customizable styling** via Tailwind classes
- **No external dependencies** for accessibility

---

## 🚀 Features Implementation Details

### Map View Component
**Logic Flow**:
1. Fetch communes on component mount
2. While loading: show "Chargement de la carte..." message
3. After loading: initialize Leaflet map
4. Add all commune markers with click handlers
5. Display statistics panel on the right
6. Handle commune selection → navigate to profile view

### State Management
```typescript
const [currentView, setCurrentView] = useState<string>('map');
const [selectedCommune, setSelectedCommune] = useState<string | null>(null);
const [communes, setCommunes] = useState<Commune[]>([]);
const [loading, setLoading] = useState(true);
```

### Navigation Flow
```
Map View
  ├─ Click Marker
  ├─ Open Popup
  └─ "Voir détails"
     └─ Navigate to Commune Profile
        └─ Back to Map
```

---

## 🔒 Security Considerations

1. **CORS Headers**: Backend should include proper CORS configuration
2. **API Rate Limiting**: Implement for external bike data endpoint
3. **Data Validation**: Frontend validates commune IDs before API calls
4. **Environment Variables**: Store API keys in `.env` files (not in repo)
5. **Error Handling**: Graceful degradation when services unavailable

---

## 🐛 Troubleshooting

### White Blank Page
- **Cause**: Backend API unavailable
- **Solution**: App auto-falls back to mock data
- **Check**: Browser console for errors

### Map Not Loading
- **Cause**: Leaflet CSS not imported
- **Solution**: Verify `import 'leaflet/dist/leaflet.css'` in component
- **Verify**: Map container has `id="map-container"`

### Port Already in Use
- **Cause**: Another service on port 3000/5175
- **Solution**: Kill process or set `PORT` env variable
- **Command**: `pkill -f node` or `npm run dev -- --port 3001`

---

## 📈 Performance Optimizations

1. **Lazy Loading**: Components loaded on-demand
2. **Memoization**: React.memo for expensive computations
3. **Debouncing**: Map pan/zoom events throttled
4. **Code Splitting**: Vite automatically chunks code
5. **CSS Optimization**: Tailwind purges unused styles in production

---

## 🔮 Future Enhancements

1. **Real-time Data**: WebSocket integration for live metrics
2. **Time Series**: Historical environmental data charts
3. **Export Features**: Download reports as PDF/CSV
4. **User Accounts**: Save preferences and favorites
5. **Mobile App**: React Native implementation
6. **Advanced Filtering**: Filter by region, population, metrics
7. **Weather Integration**: Real-time weather overlay
8. **CO2 Calculator**: Personal carbon footprint tool

---

## 📝 Dependencies Summary

### Key Frontend Libraries
| Package | Version | Purpose |
|---------|---------|---------|
| React | 18.3.1 | UI framework |
| TypeScript | Latest | Type safety |
| Leaflet | 1.9.4 | Mapping library |
| TailwindCSS | 4.1.12 | Styling |
| Radix UI | Latest | Component primitives |
| Vite | 6.3.5 | Build tool |
| Lucide React | 0.487.0 | Icons |

### Backend
| Package | Purpose |
|---------|---------|
| Express | Web server |
| Node.js | Runtime |

---

## 📞 Support & Contribution

For issues or improvements:
1. Check existing documentation
2. Review code comments
3. Test with mock data first
4. File issues with reproduction steps

---

## 📄 License

Part of EPITECH Hackathon - Product Design Track

---

## 🎓 Learning Resources

- **Leaflet Documentation**: https://leafletjs.com/
- **React Hooks**: https://react.dev/reference/react
- **TailwindCSS**: https://tailwindcss.com/
- **Express.js**: https://expressjs.com/
- **Vite**: https://vitejs.dev/

