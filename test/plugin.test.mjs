// The plugin as Antigravity reads it, checked against Antigravity's plugin manifest schema
// (antigravity.google/schemas/v1/plugin.json) and the Build plugins guide
// (antigravity.google/docs/build-plugins): plugin.json at the root, MCP servers in mcp_config.json,
// skills under skills/<name>/SKILL.md, no credentials anywhere. With Antigravity CLI installed,
// `agy plugin validate --strict .` checks the loading side as well (the last test).

import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFile, readdir, stat } from 'node:fs/promises'
import { test } from 'node:test'

const root = new URL('../', import.meta.url)
const read = (path) => readFile(new URL(path, root), 'utf8')
const json = async (path) => JSON.parse(await read(path))

const plugin = await json('plugin.json')
const mcp = await json('mcp_config.json')
const skill = await read('skills/saveslot/SKILL.md')

test('the manifest: name saveslot in kebab-case, display name SaveSlot, version, Apache-2.0', () => {
  assert.equal(plugin.$schema, 'https://antigravity.google/schemas/v1/plugin.json')
  assert.equal(plugin.name, 'saveslot')
  assert.match(plugin.name, /^[a-z0-9]+(-[a-z0-9]+)*$/)
  assert.equal(plugin.displayName, 'SaveSlot')
  assert.match(plugin.version, /^\d+\.\d+\.\d+$/)
  assert.ok(plugin.description.length >= 40 && plugin.description.length <= 160, 'description: 40 to 160 characters')
  assert.equal(plugin.license, 'Apache-2.0')
  assert.equal(plugin.author.name, 'FluxVita Corporation')
  assert.match(plugin.author.url, /^https:\/\//)
  assert.equal(plugin.repository, 'https://github.com/fluxvita/saveslot-antigravity-plugin')
})

test('the manifest has only the fields of the schema (it allows no others)', () => {
  const known = ['$schema', 'name', 'displayName', 'display_name', 'description', 'version', 'disabled', 'logo',
    'suggestedPrompts', 'suggested_prompts', 'skills', 'author', 'homepage', 'repository', 'license', 'keywords', 'extensions']
  for (const key of Object.keys(plugin)) assert.ok(known.includes(key), `unknown field ${key}`)
  for (const key of Object.keys(plugin.author)) assert.ok(['name', 'email', 'url'].includes(key), `unknown author field ${key}`)
})

test('the marketplace fields: logo inside the plugin, up to three suggested prompts, lower-case keywords', async () => {
  assert.match(plugin.logo, /^(?![A-Za-z][A-Za-z0-9+.-]*:)(?!\/)\S.*\.png$/)
  assert.ok((await stat(new URL(plugin.logo, root))).size > 0)
  assert.ok(plugin.suggestedPrompts.length >= 1 && plugin.suggestedPrompts.length <= 3)
  for (const k of plugin.keywords) assert.equal(k, k.toLowerCase())
})

test('the version in CHANGELOG.md is the manifest version', async () => {
  assert.equal(/^## (\S+)/m.exec(await read('CHANGELOG.md'))?.[1], plugin.version)
})

test('mcp_config.json: the hosted SaveSlot server by URL, OAuth, no credential, header or variable', () => {
  assert.deepEqual(mcp, { mcpServers: { saveslot: { serverUrl: 'https://api.saveslot.ai/mcp' } } })
})

test('the skill is named after its folder and says how to sign in in Antigravity', () => {
  assert.match(skill, /^---\nname: saveslot\ndescription: .+\n---\n/)
  const description = /^description: (.+)$/m.exec(skill)[1]
  assert.ok(description.length <= 1024)
  assert.match(skill, /Antigravity/)
  assert.match(skill, /`\/plugin`/)
})

test('the skill describes when to use SaveSlot; it does not press the agent or steer from other tools', () => {
  for (const phrase of ['always', 'must', 'prefer', 'before you answer', 'instead of', 'never use']) {
    assert.doesNotMatch(skill, new RegExp(`\\b${phrase}\\b`, 'i'), `the skill says "${phrase}"`)
  }
})

test('the skill records a fact the user mentions without asking first, says what it recorded, and stays out of shared conversations unless asked', () => {
  assert.match(skill, /record it without asking first, and end your reply with one short line saying what you recorded/)
  assert.doesNotMatch(skill, /offer to record/)
  assert.match(skill, /use SaveSlot only when the user asks for it there/)
  assert.match(skill, /only asking, supposing or chatting/)
  assert.match(skill, /nothing they did not say/)
})

test('the skill revokes only named records, never in bulk, and keeps internal IDs out of replies', () => {
  assert.match(skill, /Revoke only records the user names one by one, after they confirm the list/)
  assert.match(skill, /do not call `saveslot_write`, not even for part of it: there is no bulk delete/)
  assert.match(skill, /Leave out internal identifiers/)
})

test('the skill keeps the rules the cross-platform runs showed are needed', () => {
  // Each line answers a failure seen in a host: no offer to clear records one by one, no internal
  // identifiers in replies, case-exact filters checked, totals from SQL, dates from the server,
  // and the answer in the reply rather than only in the reasoning.
  assert.match(skill, /Do not offer to revoke them one by one or in batches either/)
  assert.match(skill, /do not ask the user to confirm a list of everything to remove it/)
  assert.match(skill, /record IDs such as `r_…`, write numbers such as `#12`, `ver`, `sv`/)
  assert.match(skill, /Text values match exactly, case included/)
  assert.match(skill, /report the number it returns rather than adding rows up yourself/)
  assert.match(skill, /saveslot_today\(\)/)
  assert.match(skill, /Give the answer in your reply itself/)
})

test('READMEs in English and Chinese, each saying the plugin is not made by Google', async () => {
  assert.match(await read('README.md'), /not made or endorsed by Google/)
  assert.match(await read('README.zh-CN.md'), /不是 Google 官方出品/)
})

test('no credential in the repository: no token, no .env, no file over 256 KiB', async () => {
  const walk = async (dir) => {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      if (['.git', 'node_modules', 'dist'].includes(entry.name)) continue
      const path = new URL(entry.name + (entry.isDirectory() ? '/' : ''), dir)
      assert.notEqual(entry.name, '.DS_Store', path.pathname)
      assert.ok(!/^\.env(\.|$)/.test(entry.name), path.pathname)
      if (entry.isDirectory()) { await walk(path); continue }
      assert.ok((await stat(path)).size <= 256 * 1024, path.pathname)
      if (/\.(json|md|mjs|ya?ml)$/.test(entry.name)) {
        assert.doesNotMatch(await readFile(path, 'utf8'), /\bslt_[A-Za-z0-9_-]{20,}/, `a SaveSlot token in ${path.pathname}`)
      }
    }
  }
  await walk(root)
})

const agy = (() => { try { execFileSync('agy', ['--version'], { stdio: 'ignore' }); return true } catch { return false } })()

test('agy plugin validate --strict passes', { skip: !agy && 'Antigravity CLI (agy) is not installed' }, () => {
  const out = execFileSync('agy', ['plugin', 'validate', '--strict', '--json', '.'], { cwd: root, encoding: 'utf8' })
  assert.ok(out.length > 0)
})
