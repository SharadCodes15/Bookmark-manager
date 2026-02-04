import { useState, useRef } from 'react';
import { X, Upload, AlertCircle, CheckCircle2, FolderDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBookmarks } from '@/context/BookmarkContext';

interface ImportBackupModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function ImportBackupModal({ isOpen, onClose }: ImportBackupModalProps) {
    const { importData } = useBookmarks();
    const [file, setFile] = useState<File | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isSuccess, setIsSuccess] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (selectedFile) {
            if (selectedFile.type !== 'application/json' && !selectedFile.name.endsWith('.json')) {
                setError('Please select a valid JSON file.');
                setFile(null);
                return;
            }
            setFile(selectedFile);
            setError(null);
        }
    };

    const handleImport = async () => {
        if (!file) return;

        try {
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const content = e.target?.result as string;
                    const data = JSON.parse(content);

                    if (!data.bookmarks || !Array.isArray(data.bookmarks)) {
                        throw new Error('Invalid backup format: Missing bookmarks array.');
                    }

                    importData(data);
                    setIsSuccess(true);
                    setTimeout(() => {
                        onClose();
                        setIsSuccess(false);
                        setFile(null);
                    }, 2000);
                } catch (err: any) {
                    setError(`Import failed: ${err.message}`);
                }
            };
            reader.readAsText(file);
        } catch (err) {
            setError('Failed to read file.');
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
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[80] flex items-center justify-center p-4 overflow-y-auto"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="w-full max-w-md bg-white dark:bg-gray-900 rounded-3xl shadow-2xl overflow-hidden border border-gray-100 dark:border-gray-800"
                        >
                            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-gray-800">
                                <h2 className="text-xl font-bold flex items-center gap-2 text-gray-900 dark:text-white">
                                    <FolderDown className="text-indigo-500" size={24} />
                                    Import Bookmarks
                                </h2>
                                <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors text-gray-500">
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="p-6 space-y-6">
                                {!isSuccess ? (
                                    <>
                                        <div
                                            onClick={() => fileInputRef.current?.click()}
                                            className={`border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center gap-4 cursor-pointer transition-all ${file
                                                ? 'border-indigo-500 bg-indigo-50/50 dark:bg-indigo-900/10'
                                                : 'border-gray-200 dark:border-gray-800 hover:border-indigo-400 dark:hover:border-indigo-700'
                                                }`}
                                        >
                                            <input
                                                type="file"
                                                ref={fileInputRef}
                                                onChange={handleFileChange}
                                                accept=".json"
                                                className="hidden"
                                            />
                                            <div className={`p-4 rounded-2xl ${file ? 'bg-indigo-500 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-400'}`}>
                                                <Upload size={32} />
                                            </div>
                                            <div className="text-center">
                                                <p className="font-bold text-gray-900 dark:text-white">
                                                    {file ? file.name : 'Select JSON Backup'}
                                                </p>
                                                <p className="text-sm text-gray-500 mt-1">
                                                    {file ? `${(file.size / 1024).toFixed(1)} KB` : 'Click to browse files'}
                                                </p>
                                            </div>
                                        </div>

                                        {error && (
                                            <div className="flex gap-3 p-4 bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30 rounded-2xl text-red-600 dark:text-red-400">
                                                <AlertCircle size={20} className="shrink-0" />
                                                <p className="text-sm font-medium">{error}</p>
                                            </div>
                                        )}

                                        <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/30 rounded-2xl p-4 flex gap-3">
                                            <AlertCircle className="text-amber-500 shrink-0" size={20} />
                                            <p className="text-xs text-amber-700 dark:text-amber-400 leading-relaxed font-medium">
                                                Imported bookmarks will be placed in a new separate collection. This will not overwrite your existing data.
                                            </p>
                                        </div>

                                        <div className="flex gap-3">
                                            <button
                                                onClick={onClose}
                                                className="flex-1 px-4 py-3 border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-sm font-bold transition-colors"
                                            >
                                                Cancel
                                            </button>
                                            <button
                                                disabled={!file}
                                                onClick={handleImport}
                                                className="flex-1 px-4 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-bold shadow-lg shadow-indigo-500/20 transition-all"
                                            >
                                                Import Now
                                            </button>
                                        </div>
                                    </>
                                ) : (
                                    <div className="py-12 flex flex-col items-center justify-center text-center">
                                        <div className="w-20 h-20 bg-green-100 dark:bg-green-900/20 text-green-600 rounded-full flex items-center justify-center mb-6">
                                            <CheckCircle2 size={48} />
                                        </div>
                                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Import Successful!</h3>
                                        <p className="text-gray-500">Your bookmarks have been imported into a new collection.</p>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
