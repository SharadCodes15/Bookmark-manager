import { Card } from '@/components/ui/Card';
import { useBookmarks } from '@/context/BookmarkContext';
import { ExternalLink, Clock, CheckCircle2, Trash2, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function ReadLaterWidget() {
    const { bookmarks, updateBookmark, deleteBookmark, setAddModal } = useBookmarks();

    // Filter for 'To Read' status
    const readingList = bookmarks.filter((b) => b.status === 'To Read').slice(0, 4);

    const formatTime = (ts: number) => {
        const hours = Math.floor((Date.now() - ts) / 3600000);
        if (hours === 0) return 'Just now';
        if (hours < 24) return `${hours}h ago`;
        return `${Math.floor(hours / 24)}d ago`;
    };

    const markAsRead = (id: string, e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        updateBookmark(id, { status: 'Done' });
    };

    const handleDelete = (id: string, title: string, e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (confirm(`Remove "${title}" from reading list?`)) {
            deleteBookmark(id);
        }
    };

    const handleAddArticle = () => {
        setAddModal({
            isOpen: true,
            initialCategory: 'Resource',
            initialStatus: 'To Read'
        });
    };

    return (
        <Card className="p-6 h-full flex flex-col border-white/40 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm transition-colors">
            <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    <span className="w-2 h-6 bg-amber-500 rounded-full" />
                    Queue
                </h3>
                <div className="flex items-center gap-2">
                    <button
                        onClick={handleAddArticle}
                        className="p-1.5 hover:bg-amber-50 dark:hover:bg-amber-900/20 text-amber-500 rounded-lg transition-colors"
                        title="Save New Article"
                    >
                        <Plus size={18} />
                    </button>
                    <span className="text-[10px] font-black tracking-widest text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 px-2.5 py-1 rounded-full border border-amber-100 dark:border-amber-900/50">
                        {readingList.length}
                    </span>
                </div>
            </div>

            <div className="space-y-4 flex-1">
                {readingList.length === 0 ? (
                    <button
                        onClick={handleAddArticle}
                        className="flex flex-col items-center justify-center h-full text-center p-8 bg-gray-50/50 dark:bg-gray-800/20 rounded-2xl border border-dashed border-gray-200 dark:border-gray-700 group hover:border-amber-200 dark:hover:border-amber-900 hover:bg-amber-50/30 dark:hover:bg-amber-900/10 transition-all w-full"
                    >
                        <Plus size={32} className="text-gray-300 dark:text-gray-600 group-hover:text-amber-400 mb-2" />
                        <p className="text-sm text-gray-400 dark:text-gray-500 group-hover:text-amber-600 font-bold">Add an article to read later</p>
                    </button>
                ) : (
                    <AnimatePresence>
                        {readingList.map((item) => (
                            <motion.a
                                key={item.id}
                                layout
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                href={item.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group block p-4 rounded-2xl border border-gray-100 dark:border-gray-800 bg-white/50 dark:bg-gray-800/30 hover:bg-white dark:hover:bg-gray-800 hover:border-amber-200 dark:hover:border-amber-900 hover:shadow-lg transition-all"
                            >
                                <div className="flex items-start gap-3">
                                    <div className="p-2 rounded-xl bg-gray-50 dark:bg-gray-700 border border-gray-100 dark:border-gray-600 shrink-0 group-hover:bg-amber-50 dark:group-hover:bg-amber-900/20 group-hover:border-amber-100 dark:group-hover:border-amber-900/50 transition-colors">
                                        <img src={item.faviconUrl} alt="" className="w-5 h-5 shadow-sm" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h4 className="font-bold text-gray-800 dark:text-gray-200 text-sm leading-snug group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors truncate">
                                            {item.title}
                                        </h4>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-tighter truncate shrink">
                                                {new URL(item.url).hostname}
                                            </span>
                                            <span className="text-[10px] text-gray-300 dark:text-gray-700">•</span>
                                            <span className="text-[10px] text-gray-400 dark:text-gray-500 flex items-center gap-1 font-bold whitespace-nowrap">
                                                <Clock size={10} />
                                                {formatTime(item.createdAt)}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center justify-end gap-2 mt-3 pt-3 border-t border-gray-50 dark:border-gray-800 opacity-0 group-hover:opacity-100 transition-all translateY-2 group-hover:translateY-0">
                                    <button
                                        onClick={(e) => markAsRead(item.id, e)}
                                        className="flex items-center gap-1.5 px-3 py-1.5 bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 rounded-lg text-[10px] font-black uppercase tracking-wider hover:bg-green-600 dark:hover:bg-green-500 hover:text-white transition-all shadow-sm"
                                    >
                                        <CheckCircle2 size={12} />
                                        Complete
                                    </button>
                                    <button
                                        onClick={(e) => handleDelete(item.id, item.title, e)}
                                        className="p-1.5 bg-red-50 dark:bg-red-900/20 text-red-500 dark:text-red-400 rounded-lg hover:bg-red-600 hover:text-white transition-all shadow-sm"
                                    >
                                        <Trash2 size={12} />
                                    </button>
                                    <div className="p-1.5 bg-amber-50 dark:bg-amber-900/20 text-amber-500 dark:text-amber-400 rounded-lg">
                                        <ExternalLink size={12} />
                                    </div>
                                </div>
                            </motion.a>
                        ))}
                    </AnimatePresence>
                )}
            </div>
        </Card>
    );
}
