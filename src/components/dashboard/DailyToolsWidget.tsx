import { Card } from '@/components/ui/Card';
import { useBookmarks } from '@/context/BookmarkContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X } from 'lucide-react';

export function DailyToolsWidget() {
    const { bookmarks, deleteBookmark, setIsCommandPaletteOpen } = useBookmarks();

    // Filter for bookmarks tagged as 'Daily' or 'Tool'
    const tools = bookmarks.filter(
        (b) => b.tags.includes('Daily') || b.tags.includes('Tool')
    ).slice(0, 11);

    const handleRemove = (id: string, e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (confirm('Remove this tool from dashboard?')) {
            deleteBookmark(id);
        }
    };

    return (
        <Card className="p-6 h-full border-white/40 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm transition-colors">
            <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    <span className="w-2 h-6 bg-indigo-500 rounded-full" />
                    Daily Tools
                </h3>
                <button
                    onClick={() => setIsCommandPaletteOpen(true)}
                    className="p-1.5 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 text-indigo-500 rounded-lg transition-colors"
                    title="Add Tool"
                >
                    <Plus size={18} />
                </button>
            </div>

            <div className="grid grid-cols-4 gap-4">
                <AnimatePresence>
                    {tools.map((tool) => (
                        <motion.a
                            key={tool.id}
                            layout
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            href={tool.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group relative flex flex-col items-center gap-2"
                        >
                            <div className="w-12 h-12 rounded-2xl bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-700 flex items-center justify-center transition-all group-hover:shadow-md group-hover:border-indigo-100 dark:group-hover:border-indigo-900 group-hover:-translate-y-1">
                                <img src={tool.faviconUrl} alt={tool.title} className="w-6 h-6" />

                                {/* Remove Button on Hover */}
                                <button
                                    onClick={(e) => handleRemove(tool.id, e)}
                                    className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center shadow-lg"
                                    title="Remove Tool"
                                >
                                    <X size={10} />
                                </button>
                            </div>
                            <span className="text-[10px] font-bold text-gray-500 dark:text-gray-400 truncate w-full text-center group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                                {tool.title}
                            </span>
                        </motion.a>
                    ))}
                </AnimatePresence>

                {/* Quick Add Button */}
                <button
                    onClick={() => setIsCommandPaletteOpen(true)}
                    className="flex flex-col items-center gap-2 group"
                >
                    <div className="w-12 h-12 rounded-2xl border-2 border-dashed border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-400 dark:text-gray-600 group-hover:border-indigo-300 dark:group-hover:border-indigo-800 group-hover:text-indigo-400 dark:group-hover:text-indigo-500 transition-all">
                        <Plus size={20} />
                    </div>
                    <span className="text-[10px] font-bold text-gray-400 dark:text-gray-600 uppercase tracking-wider">Add</span>
                </button>
            </div>
        </Card>
    );
}
