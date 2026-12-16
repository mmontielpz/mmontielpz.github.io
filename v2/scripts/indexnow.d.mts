type Fetcher = (url: string, init?: RequestInit) => Promise<Response>;
export const origin: string;
export const key: string;
export function signature(html: string): string;
export function changedUrls(outDir: string, fetcher?: Fetcher): Promise<string[]>;
export function submit(urls: string[], fetcher?: Fetcher, wait?: number): Promise<string>;
