import { Search, ChevronDown } from 'lucide-react';
import { useBookmarks, type SortField, type SortOrder } from '@/context/BookmarkContext';

export function FilterBar() {
    const { searchQuery, setSearchQuery, sortField, sortOrder, setSortField, setSortOrder } = useBookmarks();

    const handleSortChange = (value: string) => {
        const [field, order] = value.split('-') as [SortField, SortOrder];
        setSortField(field);
        setSortOrder(order);
    };

    return (
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                    type="text"
                    placeholder="Search bookmarks..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-white/60 dark:bg-gray-800/60 backdrop-blur-md border border-white/40 dark:border-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-sm placeholder:text-gray-400 dark:text-gray-200"
                />
            </div>

            <div className="flex gap-3">
                <div className="relative">
                    <select
                        value={`${sortField}-${sortOrder}`}
                        onChange={(e) => handleSortChange(e.target.value)}
                        className="appearance-none flex items-center gap-2 pl-4 pr-10 py-2.5 bg-white/60 dark:bg-gray-800/60 backdrop-blur-md border border-white/40 dark:border-gray-800 rounded-xl hover:bg-white/80 dark:hover:bg-gray-800 transition-colors text-sm font-bold text-gray-700 dark:text-gray-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    >
                        <option value="createdAt-desc" className="bg-white dark:bg-gray-800">Newest First</option>
                        <option value="createdAt-asc" className="bg-white dark:bg-gray-800">Oldest First</option>
                        <option value="title-asc" className="bg-white dark:bg-gray-800">Title A-Z</option>
                        <option value="title-desc" className="bg-white dark:bg-gray-800">Title Z-A</option>
                        <option value="status-asc" className="bg-white dark:bg-gray-800">Status A-Z</option>
                        <option value="category-asc" className="bg-white dark:bg-gray-800">Category A-Z</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                </div>
            </div>
        </div>
    );
}
