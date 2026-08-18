#!/usr/bin/env node

import { existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const packageRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const manifest = JSON.parse(readFileSync(resolve(packageRoot, 'package.json'), 'utf8'))
const patchFile = resolve(packageRoot, 'patches/dsh-ui-concise.patch')

function usage() {
  process.stdout.write(`dsh-ui-concise ${manifest.version}

Usage:
  dsh-ui-concise apply [deepseek-harness-path]
  dsh-ui-concise verify [deepseek-harness-path]
  dsh-ui-concise path
  dsh-ui-concise --version

Commands:
  apply   Apply the integration patch with git apply --3way
  verify  Check whether the patch applies cleanly without changing files
  path    Print the packaged patch path
`)
}

function fail(message) {
  process.stderr.write(`dsh-ui-concise: ${message}\n`)
  process.exit(1)
}

function harnessPath(value) {
  const target = resolve(value ?? '.')
  if (!existsSync(resolve(target, '.git')) || !existsSync(resolve(target, 'packages/client/ui-conversation'))) {
    fail(`not a DeepSeek Harness Git checkout: ${target}`)
  }
  return target
}

function runGit(args) {
  const result = spawnSync('git', args, { stdio: 'inherit' })
  if (result.error !== undefined) fail(result.error.message)
  process.exitCode = result.status ?? 1
}

const [command = '--help', targetArgument, ...extras] = process.argv.slice(2)
if (extras.length > 0) fail('too many arguments')

switch (command) {
  case '--help':
  case '-h':
  case 'help':
    usage()
    break
  case '--version':
  case '-v':
    process.stdout.write(`${manifest.version}\n`)
    break
  case 'path':
    if (targetArgument !== undefined) fail('path accepts no target argument')
    process.stdout.write(`${patchFile}\n`)
    break
  case 'verify':
    runGit(['-C', harnessPath(targetArgument), 'apply', '--check', patchFile])
    break
  case 'apply':
    runGit(['-C', harnessPath(targetArgument), 'apply', '--3way', patchFile])
    break
  default:
    fail(`unknown command: ${command}`)
}
