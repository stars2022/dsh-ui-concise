import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const manifest = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'))
const patch = readFileSync(resolve(root, 'patches/dsh-ui-concise.patch'), 'utf8')

function run(args) {
  const result = spawnSync(process.execPath, [resolve(root, 'bin/dsh-ui-concise.mjs'), ...args], {
    encoding: 'utf8',
  })
  assert.equal(result.status, 0, result.stderr)
  return result.stdout
}

assert.equal(run(['--version']).trim(), manifest.version)
assert.match(run(['--help']), /dsh-ui-concise apply/)
assert.equal(run(['path']).trim(), resolve(root, 'patches/dsh-ui-concise.patch'))
assert.match(patch, /^diff --git /m)
assert.match(patch, /packages\/client\/ui-conversation\/src\/client\/chat\/ChatView\.tsx/)

process.stdout.write('npm package checks passed\n')
