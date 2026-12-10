export default {
    transpilePackages: ['@somarl.com/icons'],
    turbopack: {
        // Turbopack tries to resolve `new URL(classWorkerURL, import.meta.url)` in
        // @ffmpeg/ffmpeg at build time and fails because the URL is only known at
        // runtime. We never pass `classWorkerURL` (the bundled worker is used
        // instead), so the unresolved branch is dead code.
        ignoreIssue: [
            {
                path: '**/@ffmpeg/ffmpeg/dist/esm/classes.js',
            },
        ],
    },
    async redirects () {
        return [
            {
                source: '/',
                destination: '/photo',
                permanent: true,
            },
        ]
    },
}
