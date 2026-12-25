#!/usr/bin/env bun
import fs from 'node:fs'

const { version: releasedVersion } = JSON.parse(fs.readFileSync('package.json', 'utf8'))

// npm needs a few minutes to process a new version, purging before that makes jsdelivr cache the old version again
console.log(`Waiting for ${releasedVersion} on npm...`)
for (let attempt = 1; ; attempt++) {
  // a failed request counts as "not there yet"
  const response = await fetch('https://registry.npmjs.org/sweetalert2/latest').catch(() => null)
  const version = response?.ok ? (await response.json()).version : 'nothing'
  if (version === releasedVersion) {
    break
  }
  if (attempt === 30) {
    throw new Error(`npm still serves ${version} instead of ${releasedVersion}, jsdelivr cache is not purged`)
  }
  await Bun.sleep(10_000)
}

console.log('Purge jsdelivr cache...')

const distFiles = fs.readdirSync('dist')

for (const version of ['', '@11', '@latest']) {
  console.log(` - sweetalert2${version}`)
  await fetch(`https://purge.jsdelivr.net/npm/sweetalert2${version}`)

  // dist
  for (const distFile of distFiles) {
    console.log(`   - dist/${distFile}`)
    await fetch(`https://purge.jsdelivr.net/npm/sweetalert2${version}/dist/${distFile}`)
  }
}

console.log('OK!')
