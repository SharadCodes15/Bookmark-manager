import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { ChevronDown, ChevronUp, ExternalLink, Trash2, CheckCircle2, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBookmarks } from '@/context/BookmarkContext';
import { cn } from '@/lib/utils';

export function ProjectWidget() {
    const { bookmarks, updateBookmark, deleteBookmark, setAddModal } = useBookmarks();
    const [expandedId, setExpandedId] = useState<string | null>(null);

    // Filter for active projects
    const activeProjects = bookmarks.filter(
        (b) => b.category === 'Project' && b.status === 'Active'
    );

    const toggleExpand = (id: string) => {
        setExpandedId(expandedId === id ? null : id);
    };

    const markAsDone = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        updateBookmark(id, { status: 'Done' });
    };

    const handleDelete = (id: string, title: string, e: React.MouseEvent) => {
        e.stopPropagation();
        if (confirm(`Delete project "${title}"?`)) {
            deleteBookmark(id);
        }
    };

    const handleAddProject = () => {
        setAddModal({
            isOpen: true,
            initialCategory: 'Project',
            initialStatus: 'Active'
        });
    };

    return (
        <Card className="p-6 h-full border-white/40 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm transition-colors">
            <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    <span className="w-2 h-6 bg-red-500 rounded-full" />
                    Active Projects
                </h3>
                <div className="flex items-center gap-2">
                    <button
                        onClick={handleAddProject}
                        className="p-1.5 hover:bg-red-50 dark:hover:bg-red-900/20 text-red-500 rounded-lg transition-colors"
                        title="Create New Project"
                    >
                        <Plus size={18} />
                    </button>
                    <span className="text-[10px] font-black uppercase tracking-wider px-2 py-1 rounded-full bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400">
                        {activeProjects.length} Running
                    </span>
                </div>
            </div>

            <div className="space-y-3">
                {activeProjects.length === 0 ? (
                    <button
                        onClick={handleAddProject}
                        className="w-full text-center py-10 bg-gray-50/50 dark:bg-gray-800/20 rounded-2xl border border-dashed border-gray-200 dark:border-gray-700 group hover:border-red-200 dark:hover:border-red-900 hover:bg-red-50/30 dark:hover:bg-red-900/10 transition-all"
                    >
                        <Plus size={24} className="mx-auto text-gray-300 dark:text-gray-600 group-hover:text-red-400 mb-2" />
                        <p className="text-sm text-gray-400 dark:text-gray-500 group-hover:text-red-500 font-bold">Create your first project</p>
                    </button>
                ) : (
                    activeProjects.map((project) => (
                        <div
                            key={project.id}
                            className={cn(
                                'rounded-2xl border transition-all cursor-pointer overflow-hidden',
                                expandedId === project.id
                                    ? 'border-red-100 dark:border-red-900/50 bg-red-50/30 dark:bg-red-900/10'
                                    : 'border-gray-100 dark:border-gray-800 hover:border-red-100 dark:hover:border-red-900 hover:bg-gray-50/50 dark:hover:bg-gray-800/50'
                            )}
                            onClick={() => toggleExpand(project.id)}
                        >
                            <div className="p-4 flex items-center justify-between">
                                <div className="flex items-center gap-3 min-w-0">
                                    <div className="w-10 h-10 rounded-xl bg-white dark:bg-gray-800 shadow-sm flex items-center justify-center shrink-0 border border-gray-100 dark:border-gray-700">
                                        <img src={project.faviconUrl} alt="" className="w-5 h-5" />
                                    </div>
                                    <div className="truncate">
                                        <h4 className="font-bold text-gray-800 dark:text-gray-200 truncate">{project.title}</h4>
                                        <p className="text-[10px] text-gray-400 font-medium truncate uppercase tracking-tighter">
                                            {new URL(project.url).hostname}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 text-gray-400">
                                    {expandedId === project.id ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                                </div>
                            </div>

                            <AnimatePresence>
                                {expandedId === project.id && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="px-4 pb-4 pt-0">
                                            <div className="h-px bg-red-100/50 dark:bg-red-900/50 mb-4" />
                                            <div className="flex flex-wrap gap-2 mb-4">
                                                {project.tags.map((tag) => (
                                                    <span key={tag} className="px-2 py-0.5 rounded-md bg-white dark:bg-gray-800 border border-red-100 dark:border-red-900/50 text-[10px] font-black text-red-600 dark:text-red-400 uppercase tracking-tighter">
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                            <div className="flex gap-2">
                                                <a
                                                    href={project.url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    onClick={(e) => e.stopPropagation()}
                                                    className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-white dark:bg-gray-800 border border-red-200 dark:border-red-900/50 text-red-600 dark:text-red-400 rounded-xl text-xs font-black shadow-sm hover:bg-red-50 dark:hover:bg-red-900/20 transition-all uppercase tracking-wider"
                                                >
                                                    <ExternalLink size={14} />
                                                    Launch
                                                </a>
                                                <button
                                                    onClick={(e) => markAsDone(project.id, e)}
                                                    className="px-4 py-2.5 bg-green-500 text-white rounded-xl hover:bg-green-600 transition-colors shadow-lg shadow-green-500/20"
                                                    title="Complete Project"
                                                >
                                                    <CheckCircle2 size={16} />
                                                </button>
                                                <button
                                                    onClick={(e) => handleDelete(project.id, project.title, e)}
                                                    className="px-4 py-2.5 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-xl hover:bg-red-600 hover:text-white transition-all shadow-sm"
                                                    title="Trash Project"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))
                )}
            </div>
        </Card>
    );
}
