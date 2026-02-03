import { Search, Command } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { useBookmarks } from '@/context/BookmarkContext';

export function GreetingHeader() {
    const { setIsCommandPaletteOpen } = useBookmarks();

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 5) return 'Burning the midnight oil';
        if (hour < 12) return 'Good morning';
        if (hour < 18) return 'Good afternoon';
        return 'Good evening';
    };

    const today = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric'
    });

    return (
        <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900 dark:text-white">{getGreeting()}, Sharad</h1>
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse mt-1" />
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-4 font-medium">{today}</p>

            <Card
                className="hidden sm:flex items-center gap-3 px-4 py-2.5 cursor-pointer hover:shadow-md transition-shadow border-white/40 dark:border-gray-800 bg-white dark:bg-gray-900 max-w-lg"
                onClick={() => setIsCommandPaletteOpen(true)}
            >
                <Search className="text-gray-400 dark:text-gray-500" size={16} />
                <span className="flex-1 text-gray-400 dark:text-gray-500 text-sm font-medium">Find a bookmark...</span>
                <div className="flex items-center gap-1 text-[10px] text-gray-400 dark:text-gray-500 bg-gray-100/50 dark:bg-gray-800 px-2 py-1 rounded border border-gray-100 dark:border-gray-700">
                    <Command size={10} />
                    <span className="font-bold">K</span>
                </div>
            </Card>

            {/* Mobile Search Button */}
            <button
                className="sm:hidden w-full flex items-center justify-center gap-2 py-3 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl text-gray-400 dark:text-gray-500 text-sm font-semibold shadow-sm"
                onClick={() => setIsCommandPaletteOpen(true)}
            >
                <Search size={16} />
                <span>Tap to search</span>
            </button>
        </div>
    );
}
