import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { type Bookmark, type BookmarkCategory, type BookmarkStatus, type Collection, type ThemeMode } from '@/types';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { generateSeedData } from '@/utils/seedData';
import { getFaviconUrl } from '@/utils/getFavicon';

export type SortField = 'title' | 'createdAt' | 'status' | 'category';
export type SortOrder = 'asc' | 'desc';

export interface DashboardSettings {
    visibleWidgets: string[];
    layout: 'grid' | 'list';
    compactStats: boolean;
}

export interface AddModalProps {
    isOpen: boolean;
    initialCategory?: BookmarkCategory;
    initialStatus?: BookmarkStatus;
    initialCollectionId?: string;
}

interface BookmarkContextType {
    bookmarks: Bookmark[];
    collections: Collection[];
    activeCategory: BookmarkCategory | 'All' | string; // Updated to support collection IDs as strings
    searchQuery: string;
    sortField: SortField;
    sortOrder: SortOrder;
    isCommandPaletteOpen: boolean;
    dashboardSettings: DashboardSettings;
    addModal: AddModalProps;
    theme: ThemeMode;

    // CRUD Operations
    addBookmark: (bookmark: Omit<Bookmark, 'id' | 'createdAt' | 'faviconUrl'>) => void;
    updateBookmark: (id: string, updates: Partial<Bookmark>) => void;
    deleteBookmark: (id: string) => void;

    addCollection: (collection: Omit<Collection, 'id' | 'createdAt'>) => void;
    updateCollection: (id: string, updates: Partial<Collection>) => void;
    deleteCollection: (id: string) => void;

    // State Setters
    setActiveCategory: (category: BookmarkCategory | 'All' | string) => void;
    setSearchQuery: (query: string) => void;
    setSortField: (field: SortField) => void;
    setSortOrder: (order: SortOrder) => void;
    setIsCommandPaletteOpen: (open: boolean) => void;
    setAddModal: (props: Partial<AddModalProps>) => void;
    setDashboardSettings: (settings: DashboardSettings) => void;
    setTheme: (theme: ThemeMode) => void;

    // Helpers
    getFilteredBookmarks: () => Bookmark[];
    addTagToBookmark: (id: string, tag: string) => void;
    removeTagFromBookmark: (id: string, tag: string) => void;
    importData: (data: { bookmarks: any[], collections?: any[] }) => void;
}

const BookmarkContext = createContext<BookmarkContextType | undefined>(undefined);

export function BookmarkProvider({ children }: { children: ReactNode }) {
    const [bookmarks, setBookmarks] = useLocalStorage<Bookmark[]>('bookmarks', generateSeedData());
    const [collections, setCollections] = useLocalStorage<Collection[]>('collections', [
        { id: '1', name: 'Work', color: '#6366f1', createdAt: Date.now() },
        { id: '2', name: 'Personal', color: '#ec4899', createdAt: Date.now() },
    ]);
    const [activeCategory, setActiveCategory] = useLocalStorage<BookmarkCategory | 'All' | string>('activeCategory', 'All');
    const [searchQuery, setSearchQuery] = useState<string>('');
    const [sortField, setSortField] = useLocalStorage<SortField>('sortField', 'createdAt');
    const [sortOrder, setSortOrder] = useLocalStorage<SortOrder>('sortOrder', 'desc');
    const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
    const [theme, setTheme] = useLocalStorage<ThemeMode>('theme', 'light');

    const [addModal, setAddModalState] = useState<AddModalProps>({
        isOpen: false,
    });

    const [dashboardSettings, setDashboardSettings] = useLocalStorage<DashboardSettings>('dashboardSettings', {
        visibleWidgets: ['projects', 'tools', 'readLater', 'stats', 'cta', 'recent'],
        layout: 'grid',
        compactStats: false,
    });

    // Theme Management
    useEffect(() => {
        const root = window.document.documentElement;
        root.classList.remove('light', 'dark');

        if (theme === 'system') {
            const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
            root.classList.add(systemTheme);
        } else {
            root.classList.add(theme);
        }
    }, [theme]);

    const setAddModal = (props: Partial<AddModalProps>) => {
        setAddModalState((prev) => ({ ...prev, ...props }));
    };

    // Global keyboard shortcut
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                setIsCommandPaletteOpen(true);
            }
            if (e.key === 'Escape') {
                setIsCommandPaletteOpen(false);
                setAddModal({ isOpen: false });
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    // Bookmark CRUD
    const addBookmark = (bookmark: Omit<Bookmark, 'id' | 'createdAt' | 'faviconUrl'>) => {
        const newBookmark: Bookmark = {
            ...bookmark,
            id: crypto.randomUUID(),
            faviconUrl: getFaviconUrl(bookmark.url),
            createdAt: Date.now(),
        };
        setBookmarks((prev) => [newBookmark, ...prev]);
    };

    const updateBookmark = (id: string, updates: Partial<Bookmark>) => {
        setBookmarks((prev) =>
            prev.map((bookmark) =>
                bookmark.id === id ? { ...bookmark, ...updates } : bookmark
            )
        );
    };

    const deleteBookmark = (id: string) => {
        setBookmarks((prev) => prev.filter((bookmark) => bookmark.id !== id));
    };

    // Collection CRUD
    const addCollection = (collection: Omit<Collection, 'id' | 'createdAt'>) => {
        const newCollection: Collection = {
            ...collection,
            id: crypto.randomUUID(),
            createdAt: Date.now(),
        };
        setCollections((prev) => [...prev, newCollection]);
    };

    const updateCollection = (id: string, updates: Partial<Collection>) => {
        setCollections((prev) =>
            prev.map((col) => (col.id === id ? { ...col, ...updates } : col))
        );
    };

    const deleteCollection = (id: string) => {
        setCollections((prev) => prev.filter((col) => col.id !== id));
        // Also remove collectionId from bookmarks
        setBookmarks((prev) =>
            prev.map((b) => (b.collectionId === id ? { ...b, collectionId: undefined } : b))
        );
    };

    const addTagToBookmark = (id: string, tag: string) => {
        setBookmarks((prev) =>
            prev.map((bookmark) =>
                bookmark.id === id && !bookmark.tags.includes(tag)
                    ? { ...bookmark, tags: [...bookmark.tags, tag] }
                    : bookmark
            )
        );
    };

    const removeTagFromBookmark = (id: string, tag: string) => {
        setBookmarks((prev) =>
            prev.map((bookmark) =>
                bookmark.id === id
                    ? { ...bookmark, tags: bookmark.tags.filter((t) => t !== tag) }
                    : bookmark
            )
        );
    };

    const getFilteredBookmarks = () => {
        let filtered = [...bookmarks];

        // Filter by category or collection
        if (activeCategory !== 'All') {
            const isParaCategory = ['Project', 'Area', 'Resource', 'Archive'].includes(activeCategory);
            if (isParaCategory) {
                filtered = filtered.filter((b) => b.category === activeCategory);
            } else {
                // It's a collection ID
                filtered = filtered.filter((b) => b.collectionId === activeCategory);
            }
        }

        // Filter by search query
        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase();
            filtered = filtered.filter(
                (b) =>
                    b.title.toLowerCase().includes(query) ||
                    b.url.toLowerCase().includes(query) ||
                    b.tags.some((tag) => tag.toLowerCase().includes(query))
            );
        }

        // Sort
        filtered.sort((a, b) => {
            let comparison = 0;
            switch (sortField) {
                case 'title':
                    comparison = a.title.localeCompare(b.title);
                    break;
                case 'createdAt':
                    comparison = a.createdAt - b.createdAt;
                    break;
                case 'status':
                    comparison = a.status.localeCompare(b.status);
                    break;
                case 'category':
                    comparison = a.category.localeCompare(b.category);
                    break;
            }
            return sortOrder === 'asc' ? comparison : -comparison;
        });

        return filtered;
    };

    const value: BookmarkContextType = {
        bookmarks,
        collections,
        activeCategory,
        searchQuery,
        sortField,
        sortOrder,
        isCommandPaletteOpen,
        dashboardSettings,
        addModal,
        theme,
        addBookmark,
        updateBookmark,
        deleteBookmark,
        addCollection,
        updateCollection,
        deleteCollection,
        setActiveCategory,
        setSearchQuery,
        setSortField,
        setSortOrder,
        setIsCommandPaletteOpen,
        setAddModal,
        setDashboardSettings,
        setTheme,
        getFilteredBookmarks,
        addTagToBookmark,
        removeTagFromBookmark,
        importData: (data: { bookmarks: any[], collections?: any[] }) => {
            const importFolderId = crypto.randomUUID();
            const importFolderName = `Imported (${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })})`;

            const newCollection: Collection = {
                id: importFolderId,
                name: importFolderName,
                color: '#6366f1',
                createdAt: Date.now(),
            };

            const newBookmarks: Bookmark[] = data.bookmarks.map(b => ({
                id: crypto.randomUUID(),
                title: b.title || 'Untitled Bookmark',
                url: b.url || '',
                faviconUrl: b.faviconUrl || getFaviconUrl(b.url || ''),
                category: ['Project', 'Area', 'Resource', 'Archive'].includes(b.category) ? b.category : 'Resource',
                status: ['Active', 'To Read', 'Done', 'Idle'].includes(b.status) ? b.status : 'Active',
                collectionId: importFolderId,
                tags: Array.isArray(b.tags) ? b.tags : [],
                createdAt: typeof b.createdAt === 'number' ? b.createdAt : Date.now(),
            }));

            // Filter out invalid bookmarks (missing URL)
            const validBookmarks = newBookmarks.filter(b => b.url);

            if (validBookmarks.length > 0) {
                setCollections(prev => [...prev, newCollection]);
                setBookmarks(prev => [...validBookmarks, ...prev]);
            }
        }
    };

    return <BookmarkContext.Provider value={value}>{children}</BookmarkContext.Provider>;
}

export function useBookmarks() {
    const context = useContext(BookmarkContext);
    if (context === undefined) {
        throw new Error('useBookmarks must be used within a BookmarkProvider');
    }
    return context;
}
