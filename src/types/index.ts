export type BookmarkCategory = 'Project' | 'Area' | 'Resource' | 'Archive';
export type BookmarkStatus = 'Active' | 'To Read' | 'Done' | 'Idle';
export type ThemeMode = 'light' | 'dark' | 'system';

export interface Collection {
    id: string;
    name: string;
    description?: string;
    color: string;
    icon?: string;
    createdAt: number;
}

export interface Bookmark {
    id: string;
    title: string;
    url: string;
    faviconUrl: string;
    category: BookmarkCategory;
    collectionId?: string; // Optional link to a user-defined collection
    tags: string[];
    status: BookmarkStatus;
    createdAt: number;
}
