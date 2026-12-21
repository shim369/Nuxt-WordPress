export interface Wpdata {
    id: number;
    title: {
        rendered: string;
    }
    thumbnail_url?: string;
    date: string;
    content: {
        rendered: string;
    };
    excerpt?: {
        rendered: string;
    };
}
