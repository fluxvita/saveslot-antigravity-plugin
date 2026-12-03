# SaveSlot for Antigravity

[English](README.md)

把 Google Antigravity 接到 [SaveSlot](https://saveslot.ai)：你长期记录的开销、训练、预算、进度和其他想跟踪的事，所有 Agent 共用一份，每个值都带来源和历史。你在 Antigravity、Claude、ChatGPT 或其他已接入的 Agent 里记下的，下一个 Agent 都能接着用。

插件给 Antigravity 应用、Antigravity IDE 和 Antigravity CLI 加两样东西：

- SaveSlot 的 MCP 服务（`https://api.saveslot.ai/mcp`），用 OAuth 登录，不用复制 API 密钥；
- 一个 `saveslot` 技能，告诉 Antigravity 什么时候适合用 SaveSlot、什么时候查、什么时候提议记下来。

这是 FluxVita Corporation 做的社区插件，不是 Google 官方出品，也未经 Google 背书。

## 安装

插件上架 Antigravity Marketplace 之前，从本仓库安装：

```sh
agy plugin install https://github.com/fluxvita/saveslot-antigravity-plugin
```

或者从本地副本安装：`agy plugin install /path/to/saveslot-antigravity-plugin`。装好后在 Antigravity 应用和 IDE 的 **Customizations → Installed** 里也能看到。

然后登录：在 Antigravity CLI 里运行 `/plugin`，在 **Installed** 下展开 **saveslot**，选 **Sign in**；在应用里到 **Customizations → Installed** 打开这个插件登录。浏览器会打开一个页面：登录 SaveSlot（没有账号可以免费注册），选择允许 Antigravity 做哪些事。之后问一句「这个月吃饭花了多少？」试试。

## Antigravity 会怎么用

- **查**：你问到自己的数字、进度或过去的事，或者要根据这些数据做计划、总结时，它去读你的记录。
- **记**：你让它记下或更正的，它直接记。你顺口提到一条属于已有表的新数据时，它不先问，直接记下，并用一句话告诉你记了什么，你可以让它改或撤销。
- **群聊**：在群聊等别人也能看到回复的地方，只有你在那里要求时它才用 SaveSlot。
- **不记**：你只是在问、在假设、在闲聊，或者是它推断出来、你没说出口的，都不记。它不做批量删除，只撤销你逐条点名的记录。

在 https://app.saveslot.ai 的 Agent 页面可以查看和撤销这个连接。卸载插件不会撤销授权，要在那里撤销。

## 升级和卸载

```sh
agy plugin install https://github.com/fluxvita/saveslot-antigravity-plugin   # 再装一次即升级到最新版
agy plugin disable saveslot
agy plugin uninstall saveslot
```

## 排错

- **看不到 SaveSlot 的工具**：`agy plugin list` 里 `saveslot` 应该是启用状态、带 1 个 MCP 服务；是的话按上面的步骤登录。
- **调用报授权错误**：连接已被撤销或过期，重新登录即可。
- **插件本身对不对**：`agy plugin validate --strict /path/to/saveslot-antigravity-plugin` 应通过，列出 1 个技能和 1 个 MCP 服务。

## 隐私

插件本身不保存数据，也不主动往外发任何东西。只有 Antigravity 调用 SaveSlot 工具时，才带着你登录得到的令牌请求 SaveSlot 服务器。详见 https://saveslot.ai/privacy 和 https://saveslot.ai/terms 。

## 参与贡献

改插件、跑检查见 [DEVELOPMENT.zh-CN.md](DEVELOPMENT.zh-CN.md)；拉取请求怎么提、怎么审见[参与贡献](https://github.com/fluxvita/.github/blob/main/CONTRIBUTING.zh-CN.md)。

## 支持

support@saveslot.ai

## 许可证

Apache-2.0
