# Developing the plugin

How the plugin is put together, how to try a change, and how it is published. To install and use it, see the [README](README.md). How pull requests are made and reviewed is in [CONTRIBUTING](https://github.com/fluxvita/.github/blob/main/CONTRIBUTING.md): Conventional Commit titles, `git commit -s` on every commit, no AI attribution, squash merges.

## What is in it

An Antigravity plugin, per Antigravity's [Build plugins](https://antigravity.google/docs/build-plugins) guide and [manifest schema](https://antigravity.google/schemas/v1/plugin.json):

| File | What it does |
| --- | --- |
| `plugin.json` | The manifest: name `saveslot`, display name, description, version, logo, suggested prompts, author. The schema allows no other fields. |
| `mcp_config.json` | The hosted SaveSlot MCP server by `serverUrl`. Sign-in is OAuth: SaveSlot supports Client ID Metadata Documents and dynamic client registration and accepts any `https://` redirect, so Antigravity needs no client ID or secret here. At run time the server is named `saveslot_saveslot`. |
| `skills/saveslot/SKILL.md` | When SaveSlot fits, when to read, when to record, and how to connect. |
| `assets/logo.png` | The 512×512 icon. |

There is no build step: these files are the plugin. `package.json` only holds the development scripts.

## Checks

Node 24 (`.nvmrc`) and pnpm (`corepack enable`).

```sh
pnpm check
```

runs the tests: the manifest against the schema and the Marketplace fields, `mcp_config.json`, the skill's wording, no credentials in the repository. With Antigravity CLI installed, the tests also run `agy plugin validate --strict .`.

## Trying a change

`agy plugin install .`, sign in with a test account (never your own data), and try a read, a record and a correction. To test without the browser sign-in, install a copy whose `mcp_config.json` sends `Authorization: Bearer <token>` from `saveslot connect http --name Antigravity`, outside this repository; never commit it.

## Publishing

Through the [Antigravity Marketplace partner form](https://antigravity.google/docs/build-plugins): `agy plugin validate` with no errors, the manifest's `name`, `displayName`, `description`, `version`, `logo`, `suggestedPrompts` and `author`, and `README.md`. Every update bumps `version` in `plugin.json` and adds its `CHANGELOG.md` entry.
