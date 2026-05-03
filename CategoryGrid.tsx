import { useApp } from '@/store/AppContext';
import { useNavigate } from 'react-router-dom';

interface Props {
  selectedCategory?: string;
  onSelect: (id: string | undefined) => void;
}

export function CategoryGrid({ selectedCategory, onSelect }: Props) {
  const { state } = useApp();

  return (
    <div className="py-4">
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        <button
          onClick={() => onSelect(undefined)}
          className={`shrink-0 flex flex-col items-center gap-1.5 px-4 py-3 rounded-xl transition-all duration-200 ${
            !selectedCategory ? 'bg-primary/15 ring-2 ring-primary' : 'bg-card blinkit-shadow hover:bg-muted/50'
          }`}
        >
          <span className="text-2xl">🛒</span>
          <span className="text-[11px] font-medium whitespace-nowrap">All</span>
        </button>
        {state.categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => onSelect(cat.id === selectedCategory ? undefined : cat.id)}
            className={`shrink-0 flex flex-col items-center gap-1.5 px-4 py-3 rounded-xl transition-all duration-200 ${
              selectedCategory === cat.id ? 'bg-primary/15 ring-2 ring-primary' : 'bg-card blinkit-shadow hover:bg-muted/50'
            }`}
          >
            <span className="text-2xl">{cat.icon}</span>
            <span className="text-[11px] font-medium whitespace-nowrap">{cat.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
