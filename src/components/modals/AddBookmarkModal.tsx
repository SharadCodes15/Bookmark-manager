import { useState, useEffect } from 'react';
import { X, Link, Tag, Folder, Activity, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBookmarks } from '@/context/BookmarkContext';
import { type BookmarkCategory, type BookmarkStatus } from '@/types';

export function AddBookmarkModal() {
    const { addBookmark, addModal, setAddModal, collections } = useBookmarks();
    const { isOpen, initialCategory, initialStatus, initialCollectionId } = addModal;

    const [formData, setFormData] = useState({
        title: '',
        url: '',
        category: 'Resource' as BookmarkCategory,
        status: 'Active' as BookmarkStatus,
        collectionId: '' as string,
        tags: '',
    });
    const [urlError, setUrlError] = useState('');

    const onClose = () => setAddModal({ isOpen: false });

    useEffect(() => {
        if (isOpen) {
            setFormData({
                title: '',
                url: '',
                category: initialCategory || 'Resource',
                status: initialStatus || 'Active',
                collectionId: initialCollectionId || '',
                tags: '',
            });
            setUrlError('');
        }
    }, [isOpen, initialCategory, initialStatus, initialCollectionId]);

    useEffect(() => {
        if (formData.url && !formData.title) {
            try {
                const urlObj = new URL(formData.url);
                const domain = urlObj.hostname.replace('www.', '');
                setFormData((prev) => ({ ...prev, title: domain.charAt(0).toUpperCase() + domain.slice(1) }));
            } catch {
                // Invalid URL
            }
        }
    }, [formData.url, formData.title]);

    const validateUrl = (url: string) => {
        if (!url) return true;
        try {
            new URL(url);
            setUrlError('');
            return true;
        } catch {
            setUrlError('Please enter a valid URL');
            return false;
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.title.trim() || !formData.url.trim() || !validateUrl(formData.url)) {
            return;
        }

        const tags = formData.tags
            .split(',')
            .map((t) => t.trim())
            .filter((t) => t.length > 0);

        addBookmark({
            title: formData.title,
            url: formData.url,
            category: formData.category,
            status: formData.status,
            collectionId: formData.collectionId || undefined,
            tags,
        });

        onClose();
    };

    const handleChange = (field: string, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
        if (field === 'url') validateUrl(value);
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
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="w-full max-w-lg bg-white dark:bg-gray-900 rounded-3xl shadow-2xl overflow-hidden border border-gray-100 dark:border-gray-800"
                        >
                            <div className="flex items-center justify-between px-8 py-6 border-b border-gray-100 dark:border-gray-800 bg-gradient-to-r from-indigo-50/30 to-purple-50/30 dark:from-indigo-900/10 dark:to-purple-900/10">
                                <div>
                                    <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">
                                        {initialCategory === 'Project' ? 'New Project' :
                                            initialStatus === 'To Read' ? 'Save to Reading' :
                                                'Add Bookmark'}
                                    </h1>
                                    <p className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mt-1">Organize your digital workspace</p>
                                </div>
                                <button onClick={onClose} className="p-2 hover:bg-white/60 dark:hover:bg-gray-800 rounded-xl transition-colors text-gray-500">
                                    <X size={20} />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[80vh] overflow-y-auto custom-scrollbar">
                                <div>
                                    <label htmlFor="url" className="flex items-center gap-2 text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                                        <Link size={14} /> URL
                                    </label>
                                    <input
                                        id="url"
                                        type="text"
                                        autoFocus
                                        value={formData.url}
                                        onChange={(e) => handleChange('url', e.target.value)}
                                        className={`w-full px-4 py-2.5 border ${urlError ? 'border-red-300' : 'border-gray-200 dark:border-gray-700'} bg-white dark:bg-gray-900 rounded-xl focus:ring-2 focus:ring-indigo-500/20 text-sm outline-none transition-all dark:text-gray-200`}
                                        placeholder="https://example.com"
                                    />
                                    {urlError && <p className="mt-1 text-xs text-red-500">{urlError}</p>}
                                </div>

                                <div>
                                    <label htmlFor="title" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Title</label>
                                    <input
                                        id="title"
                                        type="text"
                                        value={formData.title}
                                        onChange={(e) => handleChange('title', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 rounded-xl focus:ring-2 focus:ring-indigo-500/20 text-sm outline-none transition-all dark:text-gray-200"
                                        placeholder="Page Title"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="col-span-1">
                                        <label className="flex items-center gap-2 text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                                            <Folder size={14} /> Category
                                        </label>
                                        <select
                                            value={formData.category}
                                            onChange={(e) => handleChange('category', e.target.value)}
                                            className="w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 bg-white dark:bg-gray-900 dark:text-gray-200"
                                        >
                                            <option value="Project">🚀 Project</option>
                                            <option value="Area">📂 Area</option>
                                            <option value="Resource">📚 Resource</option>
                                            <option value="Archive">🗄️ Archive</option>
                                        </select>
                                    </div>

                                    <div className="col-span-1">
                                        <label className="flex items-center gap-2 text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                                            <Activity size={14} /> Status
                                        </label>
                                        <select
                                            value={formData.status}
                                            onChange={(e) => handleChange('status', e.target.value)}
                                            className="w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 bg-white dark:bg-gray-900 dark:text-gray-200"
                                        >
                                            <option value="Active">🟢 Active</option>
                                            <option value="To Read">📖 To Read</option>
                                            <option value="Done">✅ Done</option>
                                            <option value="Idle">⏸️ Idle</option>
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="flex items-center gap-2 text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                                        <Layers size={14} /> Collection (Optional)
                                    </label>
                                    <select
                                        value={formData.collectionId}
                                        onChange={(e) => handleChange('collectionId', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 bg-white dark:bg-gray-900 dark:text-gray-200"
                                    >
                                        <option value="">None</option>
                                        {collections.map(col => (
                                            <option key={col.id} value={col.id}>{col.name}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="flex items-center gap-2 text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                                        <Tag size={14} /> Tags (Comma separated)
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.tags}
                                        onChange={(e) => handleChange('tags', e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 rounded-xl focus:ring-2 focus:ring-indigo-500/20 text-sm outline-none dark:text-gray-200"
                                        placeholder="work, research, hobby"
                                    />
                                </div>

                                <div className="flex gap-3 pt-2">
                                    <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-sm font-bold transition-colors">Cancel</button>
                                    <button type="submit" className="flex-1 px-4 py-2.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 text-sm font-bold shadow-lg shadow-indigo-500/20 transition-all">Add Bookmark</button>
                                </div>
                            </form>
                        </motion.div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
