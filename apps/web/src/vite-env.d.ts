/// <reference types="vite/client" />

// CSS module declarations
declare module '*.css' {
    const content: string
    export default content
}

declare module '*.css?url' {
    const url: string
    export default url
}

// Environment variables
interface ImportMetaEnv {
    readonly VITE_TMDB_API_KEY: string
    readonly VITE_API_BASE_URL?: string
}

interface ImportMeta {
    readonly env: ImportMetaEnv
}
