import { Card } from '@/components/ui/Card';
import { ExternalLink, Clock } from 'lucide-react';
import { useBookmarks } from '@/context/BookmarkContext';

export function RecentActivityWidget() {
    const { bookmarks } = useBookmarks();

    // Get 5 most recent bookmarks
    const recentBookmarks = [...bookmarks]
        .sort((a, b) => b.createdAt - a.createdAt)
        .slice(0, 5);

    const formatRelativeTime = (timestamp: number) => {
        const diff = Date.now() - timestamp;
        const mins = Math.floor(diff / 60000);
        const hours = Math.floor(mins / 60);
        const days = Math.floor(hours / 24);

        if (days > 0) return `${days}d ago`;
        if (hours > 0) return `${hours}h ago`;
        if (mins > 0) return `${mins}m ago`;
        return 'Just now';
    };

    return (
        <Card className="p-5 h-full flex flex-col border-white/40 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm transition-colors">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <Clock size={18} className="text-indigo-500" />
                    <h3 className="font-bold text-gray-900 dark:text-white">Recent Activity</h3>
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-full bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400">
                    Latest
                </span>
            </div>

            <div className="space-y-3 flex-1">
                {recentBookmarks.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-center p-6 bg-gray-50/50 dark:bg-gray-800/20 rounded-xl border border-dashed border-gray-200 dark:border-gray-700">
                        <p className="text-sm text-gray-400 dark:text-gray-500 font-bold tracking-tight">No bookmarks yet</p>
                    </div>
                ) : (
                    recentBookmarks.map((bookmark) => (
                        <a
                            key={bookmark.id}
                            href={bookmark.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center gap-3 p-2 rounded-xl border border-transparent hover:border-indigo-100 dark:hover:border-indigo-900 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all shadow-sm hover:shadow-none"
                        >
                            <div className="w-8 h-8 rounded-lg bg-white dark:bg-gray-800 shadow-sm flex items-center justify-center shrink-0 border border-gray-100 dark:border-gray-700 transition-colors">
                                <img src={bookmark.faviconUrl} alt="" className="w-4 h-4 shadow-sm" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-bold text-gray-800 dark:text-gray-200 truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                                    {bookmark.title}
                                </p>
                                <div className="flex items-center gap-1.5 text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-tighter">
                                    <span className="truncate">{new URL(bookmark.url).hostname}</span>
                                    <span>•</span>
                                    <span>{formatRelativeTime(bookmark.createdAt)}</span>
                                </div>
                            </div>
                            <ExternalLink size={12} className="text-gray-300 dark:text-gray-700 group-hover:text-indigo-500 dark:group-hover:text-indigo-400 opacity-0 group-hover:opacity-100 transition-all" />
                        </a>
                    ))
                )}
            </div>
        </Card>
    );
}
