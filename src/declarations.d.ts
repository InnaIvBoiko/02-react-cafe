// modern-normalize ships no type declarations, so TypeScript can't resolve
// the bare side-effect import in main.tsx. This tells it to trust the import as-is.
declare module 'modern-normalize';
