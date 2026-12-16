/**
 * Wrap the built client bundle in an IIFE.
 *
 * The Client bundle is served as a plain script, so every top-level `const` it declares lands in the
 * page's global lexical scope. Replacing the bundle on hot reload then re-declares them
 * (`Identifier PLACEMENTS has already been declared`). An IIFE keeps the bundle's declarations in
 * its own scope.
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const file = fileURLToPath(new URL('../lib/client.js', import.meta.url))
const source = readFileSync(file, 'utf8')
if (source.trimStart().startsWith('(() => {') && source.trimEnd().endsWith('})();')) {
  // Already wrapped (for example a script rerun without a rebuild); leave it untouched.
} else {
  writeFileSync(file, `(() => {\n${source}\n})();\n`, 'utf8')
}
