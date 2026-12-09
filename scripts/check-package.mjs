// SPDX-License-Identifier: Apache-2.0
// Copyright (C) 2026 The Sankasten Authors

// Fails when the package would publish anything that runs on a consumer's machine or leaves the
// allowlist. Install-time code is how npm malware spreads, and this package ships source only, so
// any lifecycle script or extra file in the tarball is a change to look at, never a routine one.
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'

const lifecycle = [
  'preinstall',
  'install',
  'postinstall',
  'prepare',
  'prepack',
  'postpack',
  'prepublish',
  'prepublishOnly',
  'publish',
  'postpublish'
]
// npm runs `node-gyp rebuild` on install when binding.gyp is present, even with no install script,
// so the allowlist below keeps it out along with every other non-source file.
const allowed = [
  /^package\.json$/,
  /^README\.md$/,
  /^LICENSE$/,
  /^AUTHORS$/,
  /^src\/(?!.*\.test\.ts$).+\.(ts|vue|css)$/
]

const problems = []
const pkg = JSON.parse(readFileSync('package.json', 'utf8'))
for (const name of lifecycle) {
  if (pkg.scripts?.[name] !== undefined) problems.push(`package.json has a "${name}" script`)
}
for (const field of [
  'dependencies',
  'optionalDependencies',
  'bundleDependencies',
  'bundledDependencies'
]) {
  if (pkg[field] && Object.keys(pkg[field]).length > 0) {
    problems.push(`package.json has ${field}; the package ships with peer dependencies only`)
  }
}

const packed = JSON.parse(
  execFileSync('npm', ['pack', '--dry-run', '--json', '--ignore-scripts'], { encoding: 'utf8' })
)
for (const { path } of packed[0].files) {
  if (!allowed.some((re) => re.test(path))) problems.push(`tarball would include ${path}`)
}

if (problems.length > 0) {
  console.error(problems.map((p) => `check-package: ${p}`).join('\n'))
  process.exit(1)
}
console.log(
  `check-package: ${packed[0].files.length} files, no lifecycle scripts, no runtime dependencies`
)
