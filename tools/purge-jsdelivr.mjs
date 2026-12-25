#!/usr/bin/env zx
import { $, echo, fs, retry } from 'zx'

const { version: releasedVersion } = JSON.parse(fs.readFileSync('package.json', 'utf8'))

// npm needs a few minutes to process a new version, purging before that makes jsdelivr cache the old version again
echo(`Waiting for ${releasedVersion} on npm...`)
await retry(30, '10s', async () => {
  const response = await fetch('https://registry.npmjs.org/sweetalert2/latest')
  const { version } = await response.json()
  if (version !== releasedVersion) {
    throw new Error(`npm still serves ${version} instead of ${releasedVersion}, jsdelivr cache is not purged`)
  }
})

echo('Purge jsdelivr cache...')

const distFiles = fs.readdirSync('dist')

for (const version of ['', '@11', '@latest']) {
  echo(` - sweetalert2${version}`)
  await $`curl --silent https://purge.jsdelivr.net/npm/sweetalert2${version}`

  // dist
  for (const distFile of distFiles) {
    echo(`   - dist/${distFile}`)
    await $`curl --silent https://purge.jsdelivr.net/npm/sweetalert2${version}/dist/${distFile}`
  }
}

echo('OK!')
