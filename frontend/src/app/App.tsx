import { useState, useEffect } from 'react';
import { Navigation } from '@/app/components/navigation';
import { MapView } from '@/pages/map-view';
import { CommuneProfile } from '@/pages/commune-profile';
import { CommuneComparison } from '@/pages/commune-comparison';
import { Rankings } from '@/pages/rankings';
import { About } from '@/pages/about';
import { InitiativesComparison } from '@/pages/initiatives-comparison';

export default function App() {
  const [currentView, setCurrentView] = useState<string>('map');
  const [selectedCommune, setSelectedCommune] = useState<string | null>(null);

  // Force dark mode for eco-responsibility
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  const handleCommuneSelect = (communeId: string) => {
    setSelectedCommune(communeId);
    setCurrentView('profile');
  };

  const handleBackToMap = () => {
    setSelectedCommune(null);
    setCurrentView('map');
  };

  const renderView = () => {
    if (currentView === 'profile' && selectedCommune) {
      return <CommuneProfile communeId={selectedCommune} onBack={handleBackToMap} />;
    }

    switch (currentView) {
      case 'map':
        return <MapView onCommuneSelect={handleCommuneSelect} />;
      case 'compare':
        return <CommuneComparison />;
      case 'initiatives':
        return <InitiativesComparison />;
      case 'rankings':
        return <Rankings />;
      case 'about':
        return <About />;
      default:
        return <MapView onCommuneSelect={handleCommuneSelect} />;
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950">
      <Navigation currentView={currentView} onViewChange={setCurrentView} />
      {renderView()}
    </div>
  );
}
