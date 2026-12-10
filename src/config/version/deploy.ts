// @ts-expect-error: Không sao cả tin tao =)))
import {readFileSync, writeFileSync} from 'node:fs'
// @ts-expect-error: Không sao cả tin tao =)))
import { execSync, execFileSync } from "node:child_process"
// @ts-expect-error: Không sao cả tin tao =)))
import { createInterface } from 'node:readline/promises'
// @ts-expect-error: Không sao cả tin tao =)))
import { stdin, stdout } from 'node:process'

import colors from "colors"

const rl = createInterface({ input: stdin, output: stdout })
const messages = []

console.log('=== Nhập nội dung bản cập nhật (Ctrl + C để huỷ bỏ) ===')

try
{
    while (true)
    {
        const message = await rl.question('✤ ')
        if (message.length === 0) break
        messages.push(message)
    }

    const description = messages.map(message => `✤ ${ message }`).join('\n')

    const packagePath = new URL('../../../package.json', import.meta.url)
    const dataPath = new URL('./data.json', import.meta.url)
    const packageJson = JSON.parse(readFileSync(packagePath, 'utf-8'))
    const currentVersion = packageJson.version

    const date = new Date()

    const baseVersion = [String(date.getFullYear()).slice(-2), date.getMonth() + 1, date.getDate()].join('.')
    const version = currentVersion.startsWith(`${ baseVersion }.`) ? Number(currentVersion.split('.').at(-1)) + 1: currentVersion === baseVersion ? 1 : 0

    packageJson.version = version ? `${ baseVersion }.${ version }`: baseVersion

    writeFileSync(packagePath, JSON.stringify(packageJson, null, 2) + '\n')

    const data = JSON.parse(readFileSync(dataPath, 'utf-8'))
    data.versions.push({ path: packageJson.version, log: messages })

    writeFileSync(dataPath, JSON.stringify(data, null, 2) + '\n')

    execSync(`git add .`)
    execFileSync('git', ['commit', '-m', `[Version]: ${ packageJson.version }`, '-m', description], { stdio: 'inherit' })
    execSync('tsc -b', { stdio: 'inherit' })
    execSync('vite build', { stdio: 'inherit' })
    execSync('git push', { stdio: 'inherit' })

    execSync('firebase deploy', { stdio: 'inherit' })

    console.log(`\n${ colors.bold.bgYellow.black(' UPDATED ') } ${ colors.bold.cyan('[Version]')}: ${ colors.bold.green(packageJson.version) }`)
}
catch
{
    console.log('\nĐã huỷ deploy!')

}
finally
{
    rl.close()
}

