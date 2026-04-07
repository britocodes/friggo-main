import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

interface FabAddButtonProps {
    activeTab?: string;
}

export function FabAddButton({ activeTab }: FabAddButtonProps) {
    const navigate = useNavigate();

    // Only show on home and fridge tabs
    if (activeTab && !['home', 'fridge'].includes(activeTab)) return null;

    return (
        <Button
            onClick={() => navigate('/add-item')}
            size="icon"
            className="fixed bottom-20 right-4 z-40 h-14 w-14 rounded-full shadow-lg transition-all duration-200 hover:scale-105 active:scale-95 sm:bottom-24 sm:h-16 sm:w-16"
        >
            <Plus className="h-6 w-6 sm:h-7 sm:w-7" />
        </Button>
    );
}
