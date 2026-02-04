import { X, LayoutGrid, List, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBookmarks } from '@/context/BookmarkContext';

interface DashboardSettingsModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function DashboardSettingsModal({ isOpen, onClose }: DashboardSettingsModalProps) {
    const { dashboardSettings, setDashboardSettings } = useBookmarks();

    const toggleWidget = (id: string) => {
        const isVisible = dashboardSettings.visibleWidgets.includes(id);
        const newWidgets = isVisible
            ? dashboardSettings.visibleWidgets.filter((w) => w !== id)
            : [...dashboardSettings.visibleWidgets, id];

        setDashboardSettings({ ...dashboardSettings, visibleWidgets: newWidgets });
    };

    const setLayout = (layout: 'grid' | 'list') => {
        setDashboardSettings({ ...dashboardSettings, layout });
    };

    const widgets = [
        { id: 'stats', label: 'Quick Stats', description: 'Overview of your bookmark count.' },
        { id: 'projects', label: 'Active Projects', description: 'Current ongoing projects.' },
        { id: 'tools', label: 'Daily Tools', description: 'Quick access to your favorites.' },
        { id: 'readLater', label: 'Read Later', description: 'Articles saved for later reading.' },
        { id: 'recent', label: 'Recent Activity', description: 'Your most recently added links.' },
        { id: 'cta', label: 'Library Shortcut', description: 'Large card linking to your library.' },
    ];

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] flex items-center justify-center p-4 overflow-y-auto"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="w-full max-w-md bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden border dark:border-gray-800"
                        >
                            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-gray-800">
                                <h2 className="text-lg font-bold text-gray-900 dark:text-white">Customize Dashboard</h2>
                                <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors text-gray-500">
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="p-6 space-y-6">
                                {/* Layout Toggle */}
                                <div>
                                    <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 block">
                                        Layout Style
                                    </label>
                                    <div className="grid grid-cols-2 gap-3">
                                        <button
                                            onClick={() => setLayout('grid')}
                                            className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 transition-all ${dashboardSettings.layout === 'grid'
                                                ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400'
                                                : 'border-gray-100 dark:border-gray-800 hover:border-gray-200 dark:hover:border-gray-700 text-gray-500'
                                                }`}
                                        >
                                            <LayoutGrid size={18} />
                                            <span className="font-bold text-sm">Grid</span>
                                        </button>
                                        <button
                                            onClick={() => setLayout('list')}
                                            className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 transition-all ${dashboardSettings.layout === 'list'
                                                ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400'
                                                : 'border-gray-100 dark:border-gray-800 hover:border-gray-200 dark:hover:border-gray-700 text-gray-500'
                                                }`}
                                        >
                                            <List size={18} />
                                            <span className="font-bold text-sm">List</span>
                                        </button>
                                    </div>
                                </div>

                                {/* Widget Toggles */}
                                <div>
                                    <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 block">
                                        Visible Widgets
                                    </label>
                                    <div className="space-y-2">
                                        {widgets.map((widget) => {
                                            const isVisible = dashboardSettings.visibleWidgets.includes(widget.id);
                                            return (
                                                <button
                                                    key={widget.id}
                                                    onClick={() => toggleWidget(widget.id)}
                                                    className={`w-full flex items-center justify-between p-3 rounded-xl border-2 transition-all text-left ${isVisible
                                                        ? 'border-indigo-100 dark:border-indigo-900/40 bg-indigo-50/50 dark:bg-indigo-900/10'
                                                        : 'border-transparent hover:bg-gray-50 dark:hover:bg-gray-800/50'
                                                        }`}
                                                >
                                                    <div>
                                                        <p className={`font-bold text-sm ${isVisible ? 'text-indigo-900 dark:text-indigo-300' : 'text-gray-700 dark:text-gray-300'}`}>
                                                            {widget.label}
                                                        </p>
                                                        <p className="text-xs text-gray-400 dark:text-gray-500">{widget.description}</p>
                                                    </div>
                                                    <div className={`w-6 h-6 rounded-lg flex items-center justify-center transition-colors ${isVisible ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30' : 'bg-gray-100 dark:bg-gray-800 text-transparent'
                                                        }`}>
                                                        <Check size={14} />
                                                    </div>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>

                            <div className="p-4 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-100 dark:border-gray-800 text-center">
                                <button
                                    onClick={onClose}
                                    className="px-6 py-2 bg-gray-900 dark:bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-gray-800 dark:hover:bg-indigo-500 transition-all shadow-lg shadow-black/10 dark:shadow-indigo-500/20"
                                >
                                    Done
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
