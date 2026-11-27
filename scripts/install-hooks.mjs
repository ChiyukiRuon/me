import { execFileSync } from 'node:child_process'
import { chmodSync, existsSync } from 'node:fs'

if (existsSync('.git')) {
    chmodSync('.githooks/pre-commit', 0o755)
    execFileSync('git', ['config', '--local', 'core.hooksPath', '.githooks'], {
        stdio: 'inherit',
    })
}
