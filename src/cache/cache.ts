const cache: Record<string, { data: any; timestamp: number }> = {};

export const setCache = (key: string, data: any, ttlSeconds: number) => {
    cache[key] = { data, timestamp: Date.now() + ttlSeconds * 1000 };
};

export const getCache = (key: string) => {
    const item = cache[key];
    if (!item) return null;
    if (Date.now() > item.timestamp) {
        delete cache[key];
        return null;
    }
    return item.data;
};
