import { brotliCompressSync } from 'node:zlib'
import gzipPlugin from 'rollup-plugin-gzip'
import { defineConfig } from 'vite'
import RubyPlugin from 'vite-plugin-ruby'

// selectize's stylesheet still has an IE 7 hack, `*display: inline`. A browser
// skips that one declaration, but Vite's CSS minifier fails on it (or, with
// its errorRecovery option, drops the whole rule), so take it out first.
const removeStarHacks = {
  postcssPlugin: 'remove-star-hacks',
  Declaration(decl: { raws: { before?: string }, remove: () => void }) {
    if (decl.raws.before?.endsWith('*')) decl.remove()
  },
}

// Paths, ports and entrypoints come from config/vite.json, which is shared
// with the vite_rails gem.
export default defineConfig(({ mode }) => {
  // Development and test builds happen on demand, so keep them quick.
  const deployed = mode !== 'development' && mode !== 'test'

  return {
    plugins: [
      RubyPlugin(),
      // Write a .gz and a .br copy of each asset. Rails serves those to
      // browsers that accept them, which is most of the download size.
      deployed && gzipPlugin(),
      deployed && gzipPlugin({
        customCompression: (content) => brotliCompressSync(Buffer.from(content)),
        fileName: '.br',
      }),
    ],
    build: {
      // Any browser that can load ES modules. Vite's own default is newer, and
      // with it the CSS minifier rewrites Bootstrap's media queries into a
      // syntax that Safari only understands from 16.4.
      target: ['es2020', 'chrome87', 'edge88', 'firefox78', 'safari14'],
    },
    css: {
      postcss: {
        plugins: [removeStarHacks],
      },
      preprocessorOptions: {
        scss: {
          // Bootstrap 4 and Font Awesome 5 are written for an older Sass, and
          // our own stylesheets still use @import to load them.
          quietDeps: true,
          silenceDeprecations: ['import'],
        },
      },
    },
  }
})
