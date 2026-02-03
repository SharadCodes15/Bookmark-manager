import { FilterBar } from '@/components/library/FilterBar';
import { DataTable } from '@/components/library/DataTable';
import { FAB } from '@/components/library/FAB';
import { motion } from 'framer-motion';
import { useBookmarks } from '@/context/BookmarkContext';
import { type BookmarkCategory } from '@/types';

export function Library() {
    const { setAddModal, activeCategory, collections } = useBookmarks();

    const getTitle = () => {
        if (activeCategory === 'All') return 'All Library';
        const isParaCategory = ['Project', 'Area', 'Resource', 'Archive'].includes(activeCategory);
        if (isParaCategory) return `${activeCategory}s`;
        const collection = collections.find(c => c.id === activeCategory);
        return collection ? collection.name : 'Library';
    };

    return (
        <div className="p-8 max-w-7xl mx-auto h-full overflow-y-auto custom-scrollbar relative">
            <div className="mb-6">
                <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white mb-1">
                    {getTitle()}
                </h1>
                <p className="text-gray-500 dark:text-gray-400 font-medium">Manage and organize your bookmark collection.</p>
            </div>

            <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }}>
                <FilterBar />
                <DataTable />
            </motion.div>

            <FAB onClick={() => {
                const isParaCategory = ['Project', 'Area', 'Resource', 'Archive'].includes(activeCategory);
                setAddModal({
                    isOpen: true,
                    initialCategory: isParaCategory ? (activeCategory as BookmarkCategory) : undefined,
                    initialCollectionId: !isParaCategory && activeCategory !== 'All' ? activeCategory : undefined
                });
            }} />
        </div>
    );
}
