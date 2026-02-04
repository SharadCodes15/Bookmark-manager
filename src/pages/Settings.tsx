import { useBookmarks } from '@/context/BookmarkContext';
import { Card } from '@/components/ui/Card';
import { Moon, Sun, Monitor, Download, Upload, Shield, Trash2, Smartphone } from 'lucide-react';
import { ImportBackupModal } from '@/components/modals/ImportBackupModal';
import { useState } from 'react';

export function Settings() {
    const { theme, setTheme, bookmarks, collections } = useBookmarks();
    const [isImportModalOpen, setIsImportModalOpen] = useState(false);

    const stats = [
        { label: 'Total Links', value: bookmarks.length },
        { label: 'Collections', value: collections.length },
        { label: 'Storage Used', value: `${(JSON.stringify(bookmarks).length / 1024).toFixed(2)} KB` },
    ];

    const handleExport = () => {
        const data = { bookmarks, collections, exportDate: new Date().toISOString() };
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `bookmark-pro-export-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
    };

    return (
        <div className="p-8 max-w-4xl mx-auto h-full overflow-y-auto custom-scrollbar">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Settings</h1>
                <p className="text-gray-500 dark:text-gray-400">Manage your preferences, data, and appearance.</p>
            </div>

            <div className="space-y-6">
                {/* Appearance */}
                <Card className="p-6 border-gray-100 dark:border-gray-800">
                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                        <Sun className="text-amber-500" size={20} />
                        Appearance
                    </h3>
                    <div className="grid grid-cols-3 gap-4">
                        {[
                            { id: 'light', label: 'Light', icon: Sun },
                            { id: 'dark', label: 'Dark', icon: Moon },
                            { id: 'system', label: 'System', icon: Monitor },
                        ].map((t) => (
                            <button
                                key={t.id}
                                onClick={() => setTheme(t.id as any)}
                                className={`flex flex-col items-center gap-3 p-4 rounded-2xl border-2 transition-all ${theme === t.id
                                    ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400'
                                    : 'border-gray-100 dark:border-gray-800 hover:border-indigo-200 dark:hover:border-indigo-900'
                                    }`}
                            >
                                <t.icon size={24} />
                                <span className="text-sm font-bold">{t.label}</span>
                            </button>
                        ))}
                    </div>
                </Card>

                {/* Data Management */}
                <Card className="p-6 border-gray-100 dark:border-gray-800">
                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                        <Download className="text-indigo-500" size={20} />
                        Data & Backup
                    </h3>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900/50 rounded-2xl">
                            <div className="flex gap-3 items-center">
                                <div className="p-2 bg-white dark:bg-gray-800 rounded-xl shadow-sm">
                                    <Smartphone className="text-gray-400" size={18} />
                                </div>
                                <div>
                                    <p className="text-sm font-bold">Cloud Sync (Beta)</p>
                                    <p className="text-xs text-gray-500">Sync is currently disabled. Using local storage.</p>
                                </div>
                            </div>
                            <button className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold opacity-50 cursor-not-allowed">
                                Enable
                            </button>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <button
                                onClick={handleExport}
                                className="flex items-center justify-center gap-2 p-4 border border-gray-100 dark:border-gray-800 rounded-2xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-all group"
                            >
                                <Download size={18} className="text-gray-400 group-hover:text-indigo-500" />
                                <span className="text-sm font-bold">Export JSON</span>
                            </button>
                            <button
                                onClick={() => setIsImportModalOpen(true)}
                                className="flex items-center justify-center gap-2 p-4 border border-gray-100 dark:border-gray-800 rounded-2xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-all group"
                            >
                                <Upload size={18} className="text-gray-400 group-hover:text-indigo-500" />
                                <span className="text-sm font-bold">Import Backup</span>
                            </button>
                        </div>
                    </div>
                </Card>

                <ImportBackupModal
                    isOpen={isImportModalOpen}
                    onClose={() => setIsImportModalOpen(false)}
                />

                {/* Account & Security */}
                <div className="grid grid-cols-2 gap-6">
                    <Card className="p-6 border-gray-100 dark:border-gray-800">
                        <h3 className="text-sm font-bold mb-4 text-gray-400 uppercase tracking-wider flex items-center gap-2">
                            <Shield size={16} />
                            Privacy
                        </h3>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">Safe Browsing</span>
                                <div className="w-10 h-5 bg-indigo-600 rounded-full relative">
                                    <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full" />
                                </div>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">Incognito Mode</span>
                                <div className="w-10 h-5 bg-gray-200 dark:bg-gray-700 rounded-full relative">
                                    <div className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full" />
                                </div>
                            </div>
                        </div>
                    </Card>

                    <Card className="p-6 border-red-100 dark:border-red-900/30 bg-red-50/10 dark:bg-red-900/5">
                        <h3 className="text-sm font-bold mb-4 text-red-500 uppercase tracking-wider flex items-center gap-2">
                            <Trash2 size={16} />
                            Danger Zone
                        </h3>
                        <p className="text-xs text-gray-500 mb-4">Once you delete your data, there is no going back.</p>
                        <button className="w-full py-2.5 bg-red-100 dark:bg-red-900/20 text-red-600 rounded-xl text-xs font-bold hover:bg-red-600 hover:text-white transition-all">
                            Purge All Data
                        </button>
                    </Card>
                </div>

                {/* System Stats */}
                <div className="grid grid-cols-3 gap-4">
                    {stats.map((s) => (
                        <div key={s.label} className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-800">
                            <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest">{s.label}</p>
                            <p className="text-xl font-bold">{s.value}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
