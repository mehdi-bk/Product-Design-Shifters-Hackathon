import { Map, BarChart3, GitCompare, Info, Zap } from 'lucide-react';

interface NavigationProps {
  currentView: string;
  onViewChange: (view: string) => void;
}

export function Navigation({ currentView, onViewChange }: NavigationProps) {
  const navItems = [
    { id: 'map', label: 'Carte', icon: Map },
    { id: 'initiatives', label: 'Initiatives', icon: Zap },
    { id: 'compare', label: 'Comparer', icon: GitCompare },
    { id: 'rankings', label: 'Classements', icon: BarChart3 },
    { id: 'about', label: 'Méthodologie', icon: Info }
  ];

  return (
    <nav className="border-b border-neutral-800 bg-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-sm bg-green-600/20 border border-green-600/40 flex items-center justify-center">
              <span className="text-green-500 font-mono text-sm">CA</span>
            </div>
            <h1 className="text-xl text-neutral-100 font-mono tracking-tight">
              CarbonAlert
            </h1>
          </div>

          <div className="flex gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onViewChange(item.id)}
                  className={`
                    flex items-center gap-2 px-4 py-2 rounded-sm text-sm transition-colors
                    ${isActive 
                      ? 'bg-neutral-800 text-neutral-100 border border-neutral-700' 
                      : 'text-neutral-400 hover:text-neutral-200 hover:bg-neutral-900'
                    }
                  `}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
