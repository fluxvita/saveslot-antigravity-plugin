# 开发说明

插件怎么组成、怎么试改动、怎么发布。安装和使用见 [README](README.zh-CN.md)。拉取请求怎么提、怎么审见[参与贡献](https://github.com/fluxvita/.github/blob/main/CONTRIBUTING.zh-CN.md)：标题用 Conventional Commits，每个提交 `git commit -s`，不加 AI 署名，squash 合并。

## 组成

按 Antigravity 的 [Build plugins](https://antigravity.google/docs/build-plugins) 指南和[清单 schema](https://antigravity.google/schemas/v1/plugin.json) 做的 Antigravity 插件：

| 文件 | 作用 |
| --- | --- |
| `plugin.json` | 清单：名字 `saveslot`、显示名、描述、版本、图标、推荐提示、作者。schema 不允许别的字段。 |
| `mcp_config.json` | 用 `serverUrl` 指向托管的 SaveSlot MCP 服务。登录走 OAuth：SaveSlot 支持 Client ID Metadata Document 和动态客户端注册，接受任意 `https://` 回调，这里不用写 client ID 或密钥。运行时服务名是 `saveslot_saveslot`。 |
| `skills/saveslot/SKILL.md` | 什么时候适合用 SaveSlot、什么时候查、什么时候记，以及怎么接上。 |
| `assets/logo.png` | 512×512 图标。 |

没有构建步骤，这些文件就是插件本身。`package.json` 只放开发脚本。

## 检查

Node 24（`.nvmrc`）和 pnpm（`corepack enable`）。

```sh
pnpm check
```

跑测试：清单对照 schema 和 Marketplace 必填字段、`mcp_config.json`、技能措辞、仓库里没有凭据。装了 Antigravity CLI 时，测试还会跑 `agy plugin validate --strict .`。

## 试改动

`agy plugin install .`，用测试账号登录（别用自己的数据），试一次查、一次记、一次更正。不想走浏览器登录时，在仓库外另做一份副本，把 `mcp_config.json` 改成带 `Authorization: Bearer <令牌>`（令牌用 `saveslot connect http --name Antigravity` 签发）再安装；绝不提交。

## 发布

通过 [Antigravity Marketplace 合作伙伴表单](https://antigravity.google/docs/build-plugins)提交：`agy plugin validate` 无错误，清单里有 `name`、`displayName`、`description`、`version`、`logo`、`suggestedPrompts`、`author`，并带 `README.md`。每次更新都要提高 `plugin.json` 的 `version`，并在 `CHANGELOG.md` 加一条。
