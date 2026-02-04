import { useState } from 'react';
import { X, Plus, Trash2, Edit2, FolderPlus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBookmarks } from '@/context/BookmarkContext';
import { type Collection } from '@/types';

interface ManageCollectionsModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const COLORS = [
    '#6366f1', '#ec4899', '#f59e0b', '#10b981',
    '#ef4444', '#8b5cf6', '#0ea5e9', '#f97316'
];

export function ManageCollectionsModal({ isOpen, onClose }: ManageCollectionsModalProps) {
    const { collections, addCollection, updateCollection, deleteCollection } = useBookmarks();
    const [isAdding, setIsAdding] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [formData, setFormData] = useState({ name: '', color: COLORS[0] });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name.trim()) return;

        if (editingId) {
            updateCollection(editingId, formData);
        } else {
            addCollection(formData);
        }

        setIsAdding(false);
        setEditingId(null);
        setFormData({ name: '', color: COLORS[0] });
    };

    const handleEdit = (col: Collection) => {
        setEditingId(col.id);
        setFormData({ name: col.name, color: col.color });
        setIsAdding(true);
    };

    const handleDelete = (id: string, name: string) => {
        if (confirm(`Delete collection "${name}"? Bookmarks will remain but lose their collection tag.`)) {
            deleteCollection(id);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[70] flex items-center justify-center p-4 overflow-y-auto"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="w-full max-w-md bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden border dark:border-gray-800"
                        >
                            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-gray-800">
                                <h2 className="text-xl font-bold flex items-center gap-2 text-gray-900 dark:text-white">
                                    <FolderPlus className="text-indigo-500" size={24} />
                                    Manage Collections
                                </h2>
                                <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors text-gray-500">
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto custom-scrollbar">
                                {!isAdding ? (
                                    <div className="space-y-3">
                                        <button
                                            onClick={() => setIsAdding(true)}
                                            className="w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-xl text-gray-500 hover:text-indigo-600 hover:border-indigo-200 transition-all font-medium"
                                        >
                                            <Plus size={18} />
                                            Create New Collection
                                        </button>

                                        {collections.length === 0 ? (
                                            <div className="text-center py-8 text-gray-400">
                                                No collections yet.
                                            </div>
                                        ) : (
                                            collections.map((col) => (
                                                <div
                                                    key={col.id}
                                                    className="flex items-center justify-between p-3 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/50"
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <div
                                                            className="w-4 h-4 rounded-full"
                                                            style={{ backgroundColor: col.color }}
                                                        />
                                                        <span className="font-semibold text-gray-700 dark:text-gray-200">{col.name}</span>
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        <button
                                                            onClick={() => handleEdit(col)}
                                                            className="p-1.5 hover:bg-white dark:hover:bg-gray-800 rounded-lg text-gray-500 transition-colors"
                                                        >
                                                            <Edit2 size={16} />
                                                        </button>
                                                        <button
                                                            onClick={() => handleDelete(col.id, col.name)}
                                                            className="p-1.5 hover:bg-red-50 dark:hover:bg-red-900/20 text-red-500 rounded-lg transition-colors"
                                                        >
                                                            <Trash2 size={16} />
                                                        </button>
                                                    </div>
                                                </div>
                                            ))
                                        )}
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Collection Name</label>
                                            <input
                                                autoFocus
                                                type="text"
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                className="w-full px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm dark:bg-gray-800"
                                                placeholder="e.g., Design Inspiration"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Color Label</label>
                                            <div className="flex flex-wrap gap-2">
                                                {COLORS.map((c) => (
                                                    <button
                                                        key={c}
                                                        type="button"
                                                        onClick={() => setFormData({ ...formData, color: c })}
                                                        className={`w-8 h-8 rounded-full transition-transform active:scale-90 ${formData.color === c ? 'ring-2 ring-offset-2 ring-indigo-500 scale-110' : ''}`}
                                                        style={{ backgroundColor: c }}
                                                    />
                                                ))}
                                            </div>
                                        </div>

                                        <div className="flex gap-2 pt-4">
                                            <button
                                                type="button"
                                                onClick={() => { setIsAdding(false); setEditingId(null); }}
                                                className="flex-1 py-2 text-gray-600 dark:text-gray-400 font-medium hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors"
                                            >
                                                Cancel
                                            </button>
                                            <button
                                                type="submit"
                                                className="flex-1 py-2 bg-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-500/20 hover:bg-indigo-700 transition-all"
                                            >
                                                {editingId ? 'Save Changes' : 'Create Collection'}
                                            </button>
                                        </div>
                                    </form>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
