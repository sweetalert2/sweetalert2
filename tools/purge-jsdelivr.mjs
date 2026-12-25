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

const distFiles = fs.readdirSync('dist')
let outdatedPaths = ['', '@11', '@latest'].flatMap((version) => [
  `sweetalert2${version}`,
  ...distFiles.map((distFile) => `sweetalert2${version}/dist/${distFile}`),
])

// right after a release jsdelivr can still get the old version from npm and cache it, so check the result and retry
for (let attempt = 1; outdatedPaths.length; attempt++) {
  if (attempt > 5) {
    throw new Error(`jsdelivr still doesn't serve ${releasedVersion} for:\n${outdatedPaths.join('\n')}`)
  }

  console.log(`Purge jsdelivr cache, attempt ${attempt}...`)
  for (const path of outdatedPaths) {
    console.log(` - ${path}`)
    await fetch(`https://purge.jsdelivr.net/npm/${path}`).catch(() => null)
  }

  await Bun.sleep(20_000)
  const servedVersions = await Promise.all(
    outdatedPaths.map(async (path) => {
      const response = await fetch(`https://cdn.jsdelivr.net/npm/${path}`, { method: 'HEAD' }).catch(() => null)
      return response?.headers.get('x-jsd-version')
    })
  )
  outdatedPaths = outdatedPaths.filter((_, i) => servedVersions[i] !== releasedVersion)
}

console.log('OK!')
