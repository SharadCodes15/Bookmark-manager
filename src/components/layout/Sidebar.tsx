import { useState } from 'react';
import { useNavigate, useLocation, NavLink } from 'react-router-dom';
import { Home, Library, Folder, ChevronLeft, ChevronRight, Settings, Plus, Layers } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useBookmarks } from '@/context/BookmarkContext';
import { type BookmarkCategory } from '@/types';
import { ManageCollectionsModal } from '@/components/modals/ManageCollectionsModal';

export function Sidebar() {
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [isManageModalOpen, setIsManageModalOpen] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    const {
        bookmarks,
        collections,
        activeCategory,
        setActiveCategory
    } = useBookmarks();

    const handleCategoryClick = (id: BookmarkCategory | 'All' | string) => {
        setActiveCategory(id);
        if (location.pathname !== '/library') {
            navigate('/library');
        }
    };

    const getCount = (category: BookmarkCategory | 'All' | string) => {
        if (category === 'All') return bookmarks.length;
        if (['Project', 'Area', 'Resource', 'Archive'].includes(category)) {
            return bookmarks.filter((b) => b.category === category).length;
        }
        return bookmarks.filter((b) => b.collectionId === category).length;
    };

    const categories: { id: BookmarkCategory; label: string; icon: any; color: string }[] = [
        { id: 'Project', label: 'Projects', icon: Folder, color: 'text-red-500' },
        { id: 'Area', label: 'Areas', icon: Folder, color: 'text-blue-500' },
        { id: 'Resource', label: 'Resources', icon: Folder, color: 'text-amber-500' },
        { id: 'Archive', label: 'Archives', icon: Folder, color: 'text-emerald-500' },
    ];

    return (
        <motion.aside
            initial={false}
            animate={{ width: isCollapsed ? 80 : 280 }}
            className="h-full bg-white dark:bg-[#151921] border-r border-gray-100 dark:border-gray-800 flex flex-col relative z-40 transition-colors"
        >
            {/* Logo */}
            <div className="p-6 flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center shrink-0 shadow-lg shadow-indigo-500/20">
                    <Layers className="text-white" size={24} />
                </div>
                {!isCollapsed && (
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400 bg-clip-text text-transparent"
                    >
                        Bookmark Pro
                    </motion.span>
                )}
            </div>

            <div className="flex-1 px-4 py-2 space-y-8 overflow-y-auto custom-scrollbar">
                {/* Main Navigation */}
                <nav className="space-y-1">
                    <NavLink
                        to="/"
                        className={({ isActive }) => cn(
                            "flex items-center gap-3 px-4 py-3 rounded-xl transition-all group",
                            isActive
                                ? "bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400"
                                : "text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-700 dark:hover:text-gray-200"
                        )}
                    >
                        <Home size={20} className="shrink-0" />
                        {!isCollapsed && <span className="font-semibold text-sm">Dashboard</span>}
                    </NavLink>

                    <button
                        onClick={() => handleCategoryClick('All')}
                        className={cn(
                            "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all group",
                            location.pathname === '/library' && activeCategory === 'All'
                                ? "bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400"
                                : "text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-700 dark:hover:text-gray-200"
                        )}
                    >
                        <Library size={20} className="shrink-0" />
                        {!isCollapsed && <span className="font-semibold text-sm">All Library</span>}
                    </button>
                </nav>

                {/* PARA Engine */}
                <div className="space-y-2">
                    {!isCollapsed && (
                        <h3 className="px-4 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500">
                            PARA Engine
                        </h3>
                    )}
                    <div className="space-y-1">
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => handleCategoryClick(cat.id)}
                                className={cn(
                                    "w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all group",
                                    activeCategory === cat.id
                                        ? "bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400"
                                        : "text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-700 dark:hover:text-gray-200"
                                )}
                            >
                                <div className="flex items-center gap-3">
                                    <cat.icon size={20} className={cn("shrink-0", activeCategory === cat.id ? "text-current" : cat.color)} />
                                    {!isCollapsed && <span className="font-semibold text-sm">{cat.label}</span>}
                                </div>
                                {!isCollapsed && (
                                    <span className={cn(
                                        "text-[10px] font-bold px-2 py-0.5 rounded-full transition-colors",
                                        activeCategory === cat.id ? "bg-indigo-100 dark:bg-indigo-900/40" : "bg-gray-100 dark:bg-gray-800"
                                    )}>
                                        {getCount(cat.id)}
                                    </span>
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Collections */}
                <div className="space-y-2">
                    <div className="px-4 flex items-center justify-between">
                        {!isCollapsed && (
                            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500">
                                Collections
                            </h3>
                        )}
                        <button
                            onClick={() => setIsManageModalOpen(true)}
                            className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md text-gray-400 hover:text-indigo-500 transition-colors"
                        >
                            <Plus size={14} />
                        </button>
                    </div>
                    <div className="space-y-1">
                        {collections.map((col) => (
                            <button
                                key={col.id}
                                onClick={() => handleCategoryClick(col.id)}
                                className={cn(
                                    "w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all group",
                                    activeCategory === col.id
                                        ? "bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400"
                                        : "text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-700 dark:hover:text-gray-200"
                                )}
                            >
                                <div className="flex items-center gap-3">
                                    <div
                                        className="w-2 h-2 rounded-full shrink-0"
                                        style={{ backgroundColor: col.color }}
                                    />
                                    {!isCollapsed && <span className="font-semibold text-sm truncate">{col.name}</span>}
                                </div>
                                {!isCollapsed && (
                                    <span className={cn(
                                        "text-[10px] font-bold px-2 py-0.5 rounded-full transition-colors",
                                        activeCategory === col.id ? "bg-indigo-100 dark:bg-indigo-900/40" : "bg-gray-100 dark:bg-gray-800"
                                    )}>
                                        {getCount(col.id)}
                                    </span>
                                )}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bottom Section */}
            <div className="p-4 border-t border-gray-100 dark:border-gray-800 space-y-1">
                <NavLink
                    to="/settings"
                    className={({ isActive }) => cn(
                        "flex items-center gap-3 px-4 py-3 rounded-xl transition-all group",
                        isActive
                            ? "bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white"
                            : "text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-700 dark:hover:text-gray-200"
                    )}
                >
                    <Settings size={20} className="shrink-0" />
                    {!isCollapsed && <span className="font-semibold text-sm">Settings</span>}
                </NavLink>

                <button
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all group"
                >
                    {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
                    {!isCollapsed && <span className="font-semibold text-sm">Collapse Sidebar</span>}
                </button>
            </div>

            <ManageCollectionsModal
                isOpen={isManageModalOpen}
                onClose={() => setIsManageModalOpen(false)}
            />
        </motion.aside>
    );
}
