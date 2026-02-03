import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { MoreHorizontal, ExternalLink, CheckCircle2, Circle, Trash2, Plus, X, Layers } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { useBookmarks } from '@/context/BookmarkContext';
import { type BookmarkStatus } from '@/types';

const statusColors: Record<BookmarkStatus, string> = {
    'Active': 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800',
    'To Read': 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800',
    'Done': 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border-green-200 dark:border-green-800',
    'Idle': 'bg-gray-100 dark:bg-gray-800/50 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-700',
};

const tagColors: Record<string, string> = {
    'Dev': 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400',
    'Design': 'bg-pink-100 dark:bg-pink-900/30 text-pink-700 dark:text-pink-400',
    'Animation': 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400',
    'CSS': 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
    'Reading': 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400',
    'Product': 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
    'API': 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400',
    'Marketing': 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400',
    'Daily': 'bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-400',
    'Tool': 'bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-400',
    'Active': 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
};

export function DataTable() {
    const {
        getFilteredBookmarks,
        updateBookmark,
        deleteBookmark,
        addTagToBookmark,
        removeTagFromBookmark,
        collections
    } = useBookmarks();
    const [editingCell, setEditingCell] = useState<{ id: string; field: string } | null>(null);
    const [editValue, setEditValue] = useState('');
    const [addingTagFor, setAddingTagFor] = useState<string | null>(null);
    const [newTag, setNewTag] = useState('');

    const data = getFilteredBookmarks();

    const handleStatusClick = (id: string, currentStatus: BookmarkStatus) => {
        const statusCycle: BookmarkStatus[] = ['Active', 'To Read', 'Done', 'Idle'];
        const currentIndex = statusCycle.indexOf(currentStatus);
        const nextStatus = statusCycle[(currentIndex + 1) % statusCycle.length];
        updateBookmark(id, { status: nextStatus });
    };

    const startEdit = (id: string, field: string, currentValue: string) => {
        setEditingCell({ id, field });
        setEditValue(currentValue);
    };

    const finishEdit = () => {
        if (editingCell && editValue.trim()) {
            updateBookmark(editingCell.id, { [editingCell.field]: editValue });
        }
        setEditingCell(null);
        setEditValue('');
    };

    const handleDelete = (id: string, title: string) => {
        if (confirm(`Delete "${title}"?`)) {
            deleteBookmark(id);
        }
    };

    const handleAddTag = (id: string) => {
        if (newTag.trim()) {
            addTagToBookmark(id, newTag.trim());
            setNewTag('');
            setAddingTagFor(null);
        }
    };

    const formatDate = (timestamp: number) => {
        const date = new Date(timestamp);
        const now = new Date();
        const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));

        if (diffDays === 0) return 'Today';
        if (diffDays === 1) return 'Yesterday';
        if (diffDays < 7) return `${diffDays}d ago`;
        if (diffDays < 30) return `${Math.floor(diffDays / 7)}w ago`;
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    };

    const getCollection = (id?: string) => {
        return collections.find(c => c.id === id);
    };

    if (data.length === 0) {
        return (
            <Card className="p-12 text-center bg-white/50 dark:bg-gray-900/50 border-gray-100 dark:border-gray-800">
                <div className="text-gray-400 dark:text-gray-600 mb-4">
                    <svg className="w-16 h-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                </div>
                <p className="text-gray-500 dark:text-gray-400 font-bold">No bookmarks found</p>
                <p className="text-gray-400 dark:text-gray-500 text-sm mt-1">Try adjusting your filters or add a new bookmark</p>
            </Card>
        );
    }

    return (
        <Card className="overflow-hidden bg-white/40 dark:bg-gray-900/40 border-gray-100 dark:border-gray-800">
            <div className="overflow-x-auto custom-scrollbar">
                <table className="w-full text-sm text-left">
                    <thead className="text-[10px] text-gray-400 dark:text-gray-500 uppercase bg-white/50 dark:bg-gray-800/50 border-b border-gray-100 dark:border-gray-800 sticky top-0 font-black tracking-widest">
                        <tr>
                            <th className="px-6 py-4 w-[25%] font-bold">Name</th>
                            <th className="px-6 py-4 w-[20%] font-bold">URL</th>
                            <th className="px-6 py-4 w-[25%] font-bold">Tags & Collection</th>
                            <th className="px-6 py-4 w-[12%] font-bold">Status</th>
                            <th className="px-6 py-4 w-[10%] font-bold">Added</th>
                            <th className="px-4 py-4 w-[8%]"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                        <AnimatePresence>
                            {data.map((item) => (
                                <motion.tr
                                    key={item.id}
                                    layout
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="group hover:bg-white/60 dark:hover:bg-gray-800/40 transition-colors"
                                >
                                    {/* Name */}
                                    <td className="px-6 py-4 font-bold text-gray-900 dark:text-gray-100">
                                        <div className="flex items-center gap-3">
                                            <div className="p-1.5 rounded-lg bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-700 shrink-0">
                                                <img
                                                    src={item.faviconUrl}
                                                    alt=""
                                                    className="w-4 h-4"
                                                    onError={(e) => {
                                                        const target = e.target as HTMLImageElement;
                                                        target.src = 'https://www.google.com/s2/favicons?domain=example.com&sz=64';
                                                    }}
                                                />
                                            </div>
                                            {editingCell?.id === item.id && editingCell.field === 'title' ? (
                                                <input
                                                    autoFocus
                                                    className="bg-white dark:bg-gray-800 border border-indigo-500 rounded-lg px-2 py-1 outline-none w-full shadow-lg z-10 text-gray-900 dark:text-white"
                                                    value={editValue}
                                                    onChange={(e) => setEditValue(e.target.value)}
                                                    onBlur={finishEdit}
                                                    onKeyDown={(e) => {
                                                        if (e.key === 'Enter') finishEdit();
                                                        if (e.key === 'Escape') setEditingCell(null);
                                                    }}
                                                />
                                            ) : (
                                                <span
                                                    onClick={() => startEdit(item.id, 'title', item.title)}
                                                    className="cursor-text hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors truncate"
                                                    title={item.title}
                                                >
                                                    {item.title}
                                                </span>
                                            )}
                                        </div>
                                    </td>

                                    {/* URL */}
                                    <td className="px-6 py-4">
                                        <a
                                            href={item.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/30 w-fit max-w-[180px] group/url hover:border-indigo-400 dark:hover:border-indigo-500 transition-all"
                                        >
                                            <span className="truncate text-gray-500 dark:text-gray-400 text-[11px] font-bold tracking-tight">{new URL(item.url).hostname}</span>
                                            <ExternalLink size={10} className="opacity-0 group-hover/url:opacity-100 text-indigo-500 shrink-0 transition-opacity" />
                                        </a>
                                    </td>

                                    {/* Tags & Collection */}
                                    <td className="px-6 py-4">
                                        <div className="flex flex-wrap gap-1.5 items-center">
                                            {getCollection(item.collectionId) && (
                                                <span
                                                    className="px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-tighter text-white flex items-center gap-1"
                                                    style={{ backgroundColor: getCollection(item.collectionId)?.color }}
                                                >
                                                    <Layers size={8} />
                                                    {getCollection(item.collectionId)?.name}
                                                </span>
                                            )}
                                            {item.tags.map((tag) => (
                                                <span
                                                    key={tag}
                                                    className={cn(
                                                        'px-2 py-0.5 rounded-md text-[10px] font-bold flex items-center gap-1 group/tag',
                                                        tagColors[tag] || 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                                                    )}
                                                >
                                                    {tag}
                                                    <button
                                                        onClick={() => removeTagFromBookmark(item.id, tag)}
                                                        className="opacity-0 group-hover/tag:opacity-100 hover:text-red-500 transition-opacity"
                                                    >
                                                        <X size={10} />
                                                    </button>
                                                </span>
                                            ))}
                                            {addingTagFor === item.id ? (
                                                <input
                                                    autoFocus
                                                    className="px-2 py-0.5 text-[10px] border border-indigo-500 dark:border-indigo-400 bg-white dark:bg-gray-800 rounded-md w-16 outline-none dark:text-white"
                                                    value={newTag}
                                                    onChange={(e) => setNewTag(e.target.value)}
                                                    onBlur={() => { handleAddTag(item.id); setAddingTagFor(null); }}
                                                    onKeyDown={(e) => {
                                                        if (e.key === 'Enter') handleAddTag(item.id);
                                                        if (e.key === 'Escape') { setAddingTagFor(null); setNewTag(''); }
                                                    }}
                                                    placeholder="Tag..."
                                                />
                                            ) : (
                                                <button
                                                    onClick={() => setAddingTagFor(item.id)}
                                                    className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 hover:text-gray-200 opacity-0 group-hover:opacity-100 transition-all"
                                                    title="Add tag"
                                                >
                                                    <Plus size={12} />
                                                </button>
                                            )}
                                        </div>
                                    </td>

                                    {/* Status */}
                                    <td className="px-6 py-4">
                                        <button
                                            onClick={() => handleStatusClick(item.id, item.status)}
                                            className={cn(
                                                'px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 transition-all border hover:scale-105 active:scale-95',
                                                statusColors[item.status]
                                            )}
                                        >
                                            {item.status === 'Done' ? <CheckCircle2 size={12} /> : <Circle size={12} />}
                                            {item.status}
                                        </button>
                                    </td>

                                    {/* Added */}
                                    <td className="px-6 py-4 text-gray-400 dark:text-gray-500 text-[10px] tabular-nums whitespace-nowrap font-bold">
                                        {formatDate(item.createdAt)}
                                    </td>

                                    {/* Actions */}
                                    <td className="px-4 py-4">
                                        <div className="flex gap-1 justify-end">
                                            <button
                                                onClick={() => handleDelete(item.id, item.title)}
                                                className="p-2 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-400 hover:text-red-500 transition-all hover:scale-110"
                                                title="Delete"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                            <button
                                                className="p-2 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 hover:text-indigo-500 transition-all hover:scale-110"
                                                title="More options"
                                            >
                                                <MoreHorizontal size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </motion.tr>
                            ))}
                        </AnimatePresence>
                    </tbody>
                </table>
            </div>
            <div className="px-6 py-3 border-t border-gray-100 dark:border-gray-800 bg-white/30 dark:bg-gray-900/30 text-[10px] font-bold text-gray-400 uppercase tracking-widest flex justify-between items-center">
                <span>{data.length} item{data.length !== 1 ? 's' : ''} filtered</span>
                <span className="text-gray-300 dark:text-gray-600">Double click to quick-view • Hover for actions</span>
            </div>
        </Card>
    );
}
