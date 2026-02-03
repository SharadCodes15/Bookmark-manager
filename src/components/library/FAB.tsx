import { Plus } from 'lucide-react';
import { motion } from 'framer-motion';

interface FABProps {
    onClick: () => void;
}

export function FAB({ onClick }: FABProps) {
    return (
        <motion.button
            onClick={onClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="fixed bottom-8 right-8 w-14 h-14 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full shadow-lg hover:shadow-xl flex items-center justify-center transition-colors z-30"
        >
            <Plus size={24} />
        </motion.button>
    );
}
