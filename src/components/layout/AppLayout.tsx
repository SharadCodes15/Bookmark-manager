import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { CommandPalette } from '@/components/modals/CommandPalette';
import { AddBookmarkModal } from '@/components/modals/AddBookmarkModal';
import { useBookmarks } from '@/context/BookmarkContext';

export function AppLayout() {
    const { isCommandPaletteOpen, setIsCommandPaletteOpen, setAddModal } = useBookmarks();

    return (
        <div className="flex h-screen bg-[var(--background)] text-[var(--foreground)] overflow-hidden transition-colors duration-300">
            <Sidebar />
            <main className="flex-1 overflow-y-auto custom-scrollbar">
                <Outlet />
            </main>

            {/* Global Command Palette */}
            <CommandPalette
                isOpen={isCommandPaletteOpen}
                onClose={() => setIsCommandPaletteOpen(false)}
                onAddBookmark={() => setAddModal({ isOpen: true })}
            />

            {/* Global Add Modal */}
            <AddBookmarkModal />
        </div>
    );
}
