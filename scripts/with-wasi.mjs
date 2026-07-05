#!/usr/bin/env node
/**
 * with-wasi.mjs — run a command with NAPI_RS_FORCE_WASI=true so that oxc-resolver
 * (Storybook's internal module resolver) loads its WASM binding instead of the
 * native `.node`.
 *
 * Why: on a machine with Windows Smart App Control (SAC) ENFORCED, the unsigned
 * native oxc-resolver binary is blocked ("An Application Control policy has blocked
 * this file"), which crashes `storybook dev` / `storybook build`. The WASM binding
 * has no native binary for SAC to block. SAC has no per-file allow-list and is
 * effectively one-way to disable, so we route around it here instead of changing
 * the OS policy.
 *
 * Prerequisite: the WASM binding must be installed once — `npm run setup:wasi`
 * (it is a wasm32 package npm skips by default on x64, hence a forced install).
 *
 * Usage: node scripts/with-wasi.mjs <command> [...args]
 */
import { spawn } from 'node:child_process'

process.env.NAPI_RS_FORCE_WASI = 'true'

const [cmd, ...args] = process.argv.slice(2)
if (!cmd) {
  console.error('with-wasi: no command given')
  process.exit(1)
}

const child = spawn(cmd, args, { stdio: 'inherit', shell: true, env: process.env })
child.on('exit', (code) => process.exit(code ?? 0))
child.on('error', (err) => {
  console.error('with-wasi: failed to start', cmd, err)
  process.exit(1)
})
