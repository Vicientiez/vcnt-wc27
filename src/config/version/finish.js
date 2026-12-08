import { readFileSync } from "node:fs";
import colors from "colors";

const packagePath = new URL('../../../package.json', import.meta.url)
const packageJson = JSON.parse(readFileSync(packagePath, 'utf-8'))

console.log()
console.log(`${ colors.bold.bgRed.yellow(' UPDATED ') } ${ colors.bold.cyan('[Version]')}: ${ colors.bold.green(packageJson.version) }`)
