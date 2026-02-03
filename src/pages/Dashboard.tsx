import { useState } from 'react';
import { GreetingHeader } from '@/components/dashboard/GreetingHeader';
import { ProjectWidget } from '@/components/dashboard/ProjectWidget';
import { DailyToolsWidget } from '@/components/dashboard/DailyToolsWidget';
import { ReadLaterWidget } from '@/components/dashboard/ReadLaterWidget';
import { RecentActivityWidget } from '@/components/dashboard/RecentActivityWidget';
import { Card } from '@/components/ui/Card';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, Settings2 } from 'lucide-react';
import { useBookmarks } from '@/context/BookmarkContext';
import { useNavigate } from 'react-router-dom';
import { DashboardSettingsModal } from '@/components/modals/DashboardSettingsModal';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
        },
    },
} as const;

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
        y: 0,
        opacity: 1,
        transition: {
            type: 'spring' as const,
            stiffness: 100,
            damping: 15,
        },
    },
};

export function Dashboard() {
    const { bookmarks, dashboardSettings } = useBookmarks();
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    const navigate = useNavigate();

    const stats = {
        total: bookmarks.length,
        active: bookmarks.filter((b) => b.status === 'Active').length,
        toRead: bookmarks.filter((b) => b.status === 'To Read').length,
        done: bookmarks.filter((b) => b.status === 'Done').length,
    };

    const isVisible = (widgetId: string) => dashboardSettings.visibleWidgets.includes(widgetId);

    return (
        <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto h-full overflow-y-auto custom-scrollbar">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2">
                <GreetingHeader />
                <button
                    onClick={() => setIsSettingsOpen(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-white/60 dark:bg-gray-800/60 hover:bg-white dark:hover:bg-gray-800 border border-gray-100 dark:border-gray-800 rounded-xl shadow-sm transition-all text-sm font-bold text-gray-600 dark:text-gray-400 self-end sm:self-auto"
                >
                    <Settings2 size={16} />
                    <span>Customize</span>
                </button>
            </div>

            {/* Quick Stats */}
            <AnimatePresence>
                {isVisible('stats') && (
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        exit={{ opacity: 0, height: 0 }}
                        className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-8"
                    >
                        {[
                            { id: 'total', label: 'Total', value: stats.total, color: 'from-gray-500 to-gray-600' },
                            { id: 'active', label: 'Active', value: stats.active, color: 'from-blue-500 to-indigo-600' },
                            { id: 'toRead', label: 'To Read', value: stats.toRead, color: 'from-amber-500 to-orange-600' },
                            { id: 'done', label: 'Done', value: stats.done, color: 'from-green-500 to-emerald-600' },
                        ].map((stat) => (
                            <motion.div key={stat.id} variants={itemVariants}>
                                <Card className="p-3 sm:p-4 text-center hover:scale-[1.02] transition-transform cursor-default border-white/40 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
                                    <p className={`text-2xl sm:text-3xl font-black bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                                        {stat.value}
                                    </p>
                                    <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 uppercase tracking-widest font-black mt-1">
                                        {stat.label}
                                    </p>
                                </Card>
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Bento Grid Layout */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className={`grid grid-cols-1 md:grid-cols-2 ${dashboardSettings.layout === 'grid' ? 'lg:grid-cols-3' : 'lg:grid-cols-1'} gap-4 sm:gap-6`}
            >
                {isVisible('projects') && (
                    <motion.div variants={itemVariants} className={dashboardSettings.layout === 'grid' ? 'lg:col-span-2' : ''}>
                        <ProjectWidget />
                    </motion.div>
                )}

                {isVisible('tools') && (
                    <motion.div variants={itemVariants}>
                        <DailyToolsWidget />
                    </motion.div>
                )}

                {isVisible('recent') && (
                    <motion.div variants={itemVariants}>
                        <RecentActivityWidget />
                    </motion.div>
                )}

                {isVisible('readLater') && (
                    <motion.div variants={itemVariants} className={dashboardSettings.layout === 'grid' ? 'lg:row-span-2' : ''}>
                        <ReadLaterWidget />
                    </motion.div>
                )}

                {isVisible('cta') && (
                    <motion.div variants={itemVariants} className={dashboardSettings.layout === 'grid' ? 'lg:col-span-2' : ''}>
                        <div
                            className="p-6 sm:p-8 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white cursor-pointer group rounded-3xl shadow-xl hover:shadow-2xl transition-all relative overflow-hidden"
                            onClick={() => navigate('/library')}
                        >
                            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
                                <Sparkles size={120} />
                            </div>

                            <div className="relative z-10 flex items-start justify-between">
                                <div className="max-w-md">
                                    <div className="flex items-center gap-2 mb-3">
                                        <div className="p-1 px-2 rounded-full bg-white/20 text-[10px] uppercase font-bold tracking-widest">
                                            Quick Access
                                        </div>
                                    </div>
                                    <h3 className="text-2xl sm:text-3xl font-black mb-3 leading-tight">Explore Your<br />Digital Library</h3>
                                    <p className="text-white/80 text-sm sm:text-base mb-6">
                                        Filter, sort, and manage all your {bookmarks.length} bookmarks in one place.
                                    </p>
                                    <div className="flex items-center gap-2 font-bold text-sm bg-white text-indigo-600 px-5 py-2.5 rounded-xl w-fit group-hover:bg-indigo-50 transition-colors">
                                        Open Library
                                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </div>
                                <div className="hidden sm:flex p-4 bg-white/20 rounded-2xl backdrop-blur-md border border-white/20 items-center justify-center">
                                    <ArrowRight size={32} />
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </motion.div>

            <DashboardSettingsModal
                isOpen={isSettingsOpen}
                onClose={() => setIsSettingsOpen(false)}
            />
        </div>
    );
}
