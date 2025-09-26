let categoryCache = null;
let cacheTimestamp = null;
const CACHE_TTL = 5 * 60 * 1000;

exports.getCache = () => {
    const now = Date.now();
    if(categoryCache && cacheTimestamp && (now - cacheTimestamp < CACHE_TTL)) {
        return categoryCache;
    }
     return null;
}

exports.setCache = (tree) => {
    categoryCache = tree;
    cacheTimestamp = Date.now();
}

exports.invalidateCache = () => {
    categoryCache = null;
    cacheTimestamp = null;
}