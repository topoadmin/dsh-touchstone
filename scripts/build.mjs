/**
 * 最小原型构建脚本：
 * - 宿主：src/index.js -> lib/index.js（ESM，保持 dsh 包依赖为 external）
 * - 浏览器端：src/client/index.jsx + style.css -> lib/client.js（dsh lazy-CJS factory 包装）
 *
 * 用法：node scripts/build.mjs [--watch]
 */
import { mkdir, rm, writeFile } from 'node:fs/promises'
import process from 'node:process'
import * as esbuild from 'esbuild'

const watch = process.argv.includes('--watch')
const PKG_ID = 'dsh-touchstone'
const CLIENT_EXTERNALS = ['react', 'react-dom', 'react-dom/client', 'react/jsx-runtime', '@deepseek-ai/*']

async function buildHost() {
  await esbuild.build({
    entryPoints: ['src/index.js'],
    outfile: 'lib/index.js',
    bundle: true,
    format: 'esm',
    platform: 'node',
    target: 'node22',
    external: ['@deepseek-ai/*'],
    sourcemap: false,
    logLevel: 'info',
  })
}

function wrapClientFactory(js, cssText) {
  const styleCode = cssText
    ? `if (typeof document !== 'undefined') {
  var style = document.getElementById('${PKG_ID}-style');
  if (!style) {
    style = document.createElement('style');
    style.id = '${PKG_ID}-style';
    document.head.appendChild(style);
  }
  style.textContent = ${JSON.stringify(cssText)};
}`
    : ''
  return `window.__ModuleLoader__.load({
  id: \`${PKG_ID}\`,
  factory: require => {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: \`Module\` });
    ${styleCode}
    ${js}
    return module.exports;
  },
});
`
}

async function buildClient() {
  const result = await esbuild.build({
    entryPoints: ['src/client/index.jsx'],
    outdir: 'lib',
    bundle: true,
    write: false,
    format: 'cjs',
    platform: 'browser',
    target: 'es2020',
    jsx: 'automatic',
    external: CLIENT_EXTERNALS,
    loader: { '.css': 'css' },
    sourcemap: false,
    logLevel: 'silent',
  })
  let js = ''
  let css = ''
  for (const file of result.outputFiles) {
    if (file.path.endsWith('.css')) css += file.text
    else js += file.text
  }
  await writeFile('lib/client.js', wrapClientFactory(js, css), 'utf8')
  console.log(`[build] lib/client.js written (js=${js.length}B css=${css.length}B)`)
}

async function buildAll() {
  await mkdir('lib', { recursive: true })
  await buildHost()
  await buildClient()
  console.log('[build] done')
}

if (watch) {
  await rm('lib', { recursive: true, force: true })
  await buildAll()
  console.log('[build] watching src/ ...')
  const ctxHost = await esbuild.context({
    entryPoints: ['src/index.js'],
    outfile: 'lib/index.js',
    bundle: true,
    format: 'esm',
    platform: 'node',
    target: 'node22',
    external: ['@deepseek-ai/*'],
    plugins: [{
      name: 'watch-log',
      setup(build) {
        build.onEnd(result => {
          if (result.errors.length === 0) console.log(`[watch] lib/index.js rebuilt ${new Date().toISOString()}`)
        })
      },
    }],
  })
  const ctxClient = await esbuild.context({
    entryPoints: ['src/client/index.jsx'],
    outdir: 'lib',
    bundle: true,
    write: false,
    format: 'cjs',
    platform: 'browser',
    target: 'es2020',
    jsx: 'automatic',
    external: CLIENT_EXTERNALS,
    loader: { '.css': 'css' },
    plugins: [{
      name: 'client-wrapper',
      setup(build) {
        build.onEnd(async result => {
          if (result.errors.length > 0) return
          let js = ''
          let css = ''
          for (const file of result.outputFiles ?? []) {
            if (file.path.endsWith('.css')) css += file.text
            else js += file.text
          }
          await writeFile('lib/client.js', wrapClientFactory(js, css), 'utf8')
          console.log(`[watch] lib/client.js rebuilt ${new Date().toISOString()} (js=${js.length}B css=${css.length}B)`)
        })
      },
    }],
  })
  await ctxHost.watch()
  await ctxClient.watch()
} else {
  await buildAll()
}
