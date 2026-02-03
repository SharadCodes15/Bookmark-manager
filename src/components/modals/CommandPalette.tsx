import { useState, useEffect, useRef } from 'react';
import { Search, Plus, ExternalLink, Folder, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBookmarks } from '@/context/BookmarkContext';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface CommandPaletteProps {
    isOpen: boolean;
    onClose: () => void;
    onAddBookmark: () => void;
}

export function CommandPalette({ isOpen, onClose, onAddBookmark }: CommandPaletteProps) {
    const { bookmarks } = useBookmarks();
    const [query, setQuery] = useState('');
    const [selectedIndex, setSelectedIndex] = useState(0);
    const inputRef = useRef<HTMLInputElement>(null);
    const navigate = useNavigate();

    // Reset state when opened
    useEffect(() => {
        if (isOpen) {
            setQuery('');
            setSelectedIndex(0);
            setTimeout(() => inputRef.current?.focus(), 50);
        }
    }, [isOpen]);

    // Filter bookmarks based on query
    const filteredBookmarks = query.trim()
        ? bookmarks.filter(
            (b) =>
                b.title.toLowerCase().includes(query.toLowerCase()) ||
                b.url.toLowerCase().includes(query.toLowerCase()) ||
                b.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()))
        ).slice(0, 5)
        : bookmarks.slice(0, 5);

    // Quick actions
    const actions = [
        { id: 'new', label: 'Add New Bookmark', icon: Plus, action: () => { onAddBookmark(); onClose(); } },
        { id: 'library', label: 'Go to Library', icon: Folder, action: () => { navigate('/library'); onClose(); } },
        { id: 'dashboard', label: 'Go to Dashboard', icon: Clock, action: () => { navigate('/'); onClose(); } },
    ];

    const allItems = [
        ...actions.map((a) => ({ type: 'action' as const, ...a })),
        ...filteredBookmarks.map((b) => ({ type: 'bookmark' as const, ...b })),
    ];

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (!isOpen) return;

            switch (e.key) {
                case 'ArrowDown':
                    e.preventDefault();
                    setSelectedIndex((prev) => Math.min(prev + 1, allItems.length - 1));
                    break;
                case 'ArrowUp':
                    e.preventDefault();
                    setSelectedIndex((prev) => Math.max(prev - 1, 0));
                    break;
                case 'Enter':
                    e.preventDefault();
                    const selected = allItems[selectedIndex];
                    if (selected) {
                        if (selected.type === 'action') {
                            selected.action();
                        } else {
                            window.open(selected.url, '_blank');
                            onClose();
                        }
                    }
                    break;
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, selectedIndex, allItems, onClose]);

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
                    />

                    {/* Palette */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -20 }}
                        className="fixed top-[20%] left-1/2 -translate-x-1/2 w-full max-w-xl bg-white dark:bg-gray-900 rounded-2xl shadow-2xl z-50 overflow-hidden border dark:border-gray-800"
                    >
                        {/* Search Input */}
                        <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
                            <Search className="text-gray-400 dark:text-gray-500" size={20} />
                            <input
                                ref={inputRef}
                                type="text"
                                value={query}
                                onChange={(e) => {
                                    setQuery(e.target.value);
                                    setSelectedIndex(0);
                                }}
                                placeholder="Search bookmarks or type a command..."
                                className="flex-1 outline-none text-lg placeholder:text-gray-400 dark:placeholder:text-gray-600 bg-transparent text-gray-900 dark:text-gray-100"
                            />
                            <kbd className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-800 rounded text-gray-500 dark:text-gray-400 border dark:border-gray-700">ESC</kbd>
                        </div>

                        {/* Results */}
                        <div className="max-h-[400px] overflow-y-auto p-2">
                            {/* Quick Actions */}
                            {!query && (
                                <div className="mb-2">
                                    <p className="px-3 py-1 text-xs font-black text-gray-400 dark:text-gray-600 uppercase tracking-widest">Quick Actions</p>
                                    {actions.map((action, index) => (
                                        <button
                                            key={action.id}
                                            onClick={action.action}
                                            className={cn(
                                                'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors',
                                                selectedIndex === index
                                                    ? 'bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400'
                                                    : 'hover:bg-gray-50 dark:hover:bg-gray-800/40 text-gray-700 dark:text-gray-300'
                                            )}
                                        >
                                            <action.icon size={18} />
                                            <span className="font-bold">{action.label}</span>
                                        </button>
                                    ))}
                                </div>
                            )}

                            {/* Bookmarks */}
                            <div>
                                <p className="px-3 py-1 text-xs font-semibold text-gray-400 uppercase">
                                    {query ? 'Search Results' : 'Recent Bookmarks'}
                                </p>
                                {filteredBookmarks.length === 0 ? (
                                    <p className="px-3 py-4 text-center text-gray-400">No bookmarks found</p>
                                ) : (
                                    filteredBookmarks.map((bookmark, index) => {
                                        const itemIndex = query ? index : index + actions.length;
                                        return (
                                            <button
                                                key={bookmark.id}
                                                onClick={() => {
                                                    window.open(bookmark.url, '_blank');
                                                    onClose();
                                                }}
                                                className={cn(
                                                    'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors',
                                                    selectedIndex === itemIndex
                                                        ? 'bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 font-bold'
                                                        : 'hover:bg-gray-50 dark:hover:bg-gray-800/40 text-gray-700 dark:text-gray-300 font-medium'
                                                )}
                                            >
                                                <img src={bookmark.faviconUrl} alt="" className="w-5 h-5 rounded shadow-sm bg-white dark:bg-gray-700 p-0.5" />
                                                <div className="flex-1 min-w-0">
                                                    <p className="truncate">{bookmark.title}</p>
                                                    <p className="text-[10px] text-gray-400 dark:text-gray-500 truncate font-black tracking-tight uppercase">{new URL(bookmark.url).hostname}</p>
                                                </div>
                                                <ExternalLink size={14} className="text-gray-400 dark:text-gray-600" />
                                            </button>
                                        );
                                    })
                                )}
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="px-4 py-2 border-t border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-gray-400 dark:text-gray-600">
                            <div className="flex gap-4">
                                <span><kbd className="px-1 py-0.5 bg-white dark:bg-gray-800 rounded border dark:border-gray-700">↑↓</kbd> navigate</span>
                                <span><kbd className="px-1 py-0.5 bg-white dark:bg-gray-800 rounded border dark:border-gray-700">↵</kbd> select</span>
                            </div>
                            <span>
                                <kbd className="px-1 py-0.5 bg-white dark:bg-gray-800 rounded border dark:border-gray-700 tracking-normal capitalize font-bold">Ctrl K</kbd> to open
                            </span>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
