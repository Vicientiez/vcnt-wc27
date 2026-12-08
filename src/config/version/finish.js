import { readFileSync } from "node:fs";
import colors from "colors";
import { execSync } from 'node:child_process'



const packagePath = new URL('../../../package.json', import.meta.url)
const packageJson = JSON.parse(readFileSync(packagePath, 'utf-8'))

execSync(`git add .`)
execSync(`git commit -m "[Version]: ${ packageJson.version }"`, { stdio: 'inherit' })
// execSync('git push', { stdio: 'inherit' })

console.log()
console.log(`${ colors.bold.bgYellow.black(' UPDATED ') } ${ colors.bold.cyan('[Version]')}: ${ colors.bold.green(packageJson.version) }`)
