import { defineNuxtConfig } from "nuxt/config";

export default defineNuxtConfig({
    extends: ['docus'],
    modules: [
        "@nuxt/ui",
        "@nuxt/image",
        "@nuxt/content",
        "@nuxt/eslint",
        "@nuxtjs/seo" // Includes Sitemap, Robots, Schema.org, OG Image, SEO Meta
    ],

    site: {
        url: 'https://laravel-zap.com',
        name: 'Laravel Zap',
        description: 'Flexible schedule management for modern Laravel applications.',
        defaultLocale: 'en',
        trailingSlash: false,
    },

    // Nuxt SEO module configuration
    robots: {
        credits: false,
        disallow: ['/api/**'],
        sitemap: ['https://laravel-zap.com/sitemap.xml'],
    },
    sitemap: {
        credits: false,
        autoLastmod: true,
        discoverImages: true,
    },
    schemaOrg: {
        identity: {
            type: 'Organization',
            name: 'Laravel Zap',
            url: 'https://laravel-zap.com',
            logo: 'https://laravel-zap.com/logo.png',
            sameAs: [
                'https://github.com/ludoguenet/laravel-zap',
                'https://bsky.app/profile/laraveljutsu.bsky.social',
                'https://www.linkedin.com/in/ludoguenet',
                'https://www.youtube.com/@ludovicguenet',
            ],
        },
    },
    ogImage: {
        enabled: true,
    },
    // Docus already serves llms.txt, markdown pages and the MCP endpoint
    aiReady: {
        enabled: false,
    },

    // Use layer-relative alias so Nuxt resolves from /app
    css: ['~/assets/css/main.css'],

    // Production optimizations
    nitro: {
        prerender: {
            crawlLinks: true,
            routes: ['/'],
        },
        compressPublicAssets: true,
        minify: true,
    },

    // Build optimizations
    experimental: {
        payloadExtraction: true,
        serverAppConfig: false,
    },

    // Performance optimizations
    vite: {
        optimizeDeps: {
            include: [
                '@vue/devtools-core',
                '@vue/devtools-kit',
                '@unhead/schema-org/vue',
                '@vueuse/core',
            ]
        },
        build: {
            cssCodeSplit: true,
            rollupOptions: {
                output: {
                    manualChunks(id) {
                        if (id.includes('node_modules/vue/')) {
                            return 'vue-vendor'
                        }
                    },
                },
            },
        },
    },

    // Image optimization
    image: {
        quality: 80,
        format: ['webp', 'avif', 'png', 'jpg'],
    },
    app: {
        head: {
            htmlAttrs: {
                lang: 'en'
            },
            link: [
                // Favicon
                { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
                { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
                { rel: 'icon', type: 'image/png', sizes: '96x96', href: '/favicon-96x96.png' },
                // Apple Touch Icon
                { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
                // Web App Manifest
                { rel: 'manifest', href: '/site.webmanifest' }
            ],
            meta: [
                { name: 'viewport', content: 'width=device-width, initial-scale=1' },
                { name: 'theme-color', content: '#ffbb22' },

                // PWA
                { name: 'mobile-web-app-capable', content: 'yes' },
                { name: 'apple-mobile-web-app-capable', content: 'yes' },
                { name: 'apple-mobile-web-app-status-bar-style', content: 'default' },
                { name: 'apple-mobile-web-app-title', content: 'Laravel Zap' }
            ]
        }
    },
    colorMode: {
        preference: 'system',
        fallback: 'light',
        classSuffix: ''
    },
    fonts: {
        families: [
            { name: 'Hanken Grotesk', provider: 'google', weights: [400, 500, 600, 700, 800] },
            { name: 'JetBrains Mono', provider: 'google', weights: [400, 500] },
        ],
    },
    content: {
        build: {
            markdown: {
                highlight: {
                    theme: {
                        light: 'github-light',
                        dark: 'github-dark'
                    },
                    langs: ['json', 'js', 'ts', 'html', 'css', 'vue', 'shell', 'mdc', 'md', 'yaml', 'php']
                }
            }
        }
    }
})
