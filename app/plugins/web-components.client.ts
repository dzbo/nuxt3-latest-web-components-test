/**
 * Load web components early in the app lifecycle
 * This runs after wagmi to ensure core functionality is ready first
 */
export default defineNuxtPlugin({
  name: 'web-components',
  enforce: 'pre',
  parallel: false, // Keep sequential to avoid partial initialization
  async setup() {
    // Only load on client side
    if (!import.meta.client) return

    try {
      await import('@lukso/web-components')
    } catch (error) {
      console.error('[WebComponents] Failed to load web components:', error)
      // Continue anyway - the app should still work without web components
    }
  },
})
