#!/usr/bin/env bun
import fs from 'node:fs'
import { $ } from 'bun'

console.log('Resetting the branch...')
await $`git checkout .`
console.log('')

// the command has been called by semantic-release, bump version in src/SweetAlert.js before building dist
if (process.env.VERSION) {
  console.log('Updating the version in src/SweetAlert.js...')
  fs.writeFileSync(
    'src/SweetAlert.js',
    fs.readFileSync('src/SweetAlert.js', 'utf8').replace(/version = '(.*?)'/, `version = '${process.env.VERSION}'`)
  )
  await $`git add src/SweetAlert.js`
  console.log('')
}

console.log('Running the build...')
await $`bun run build`
console.log('')

console.log('OK!')
