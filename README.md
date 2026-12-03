# SaveSlot for Antigravity

[简体中文](README.zh-CN.md)

Connect Google Antigravity to [SaveSlot](https://saveslot.ai): the spending, workouts, budgets, progress and anything else you track over time, in one copy every agent shares, each value with its sources and history. What you record in Antigravity, Claude, ChatGPT or any other connected agent, the next one can answer from.

The plugin adds two things to the Antigravity app, Antigravity IDE and Antigravity CLI:

- the SaveSlot MCP server (`https://api.saveslot.ai/mcp`), signed in with OAuth, no API key to copy;
- a `saveslot` skill that tells Antigravity when SaveSlot fits, when to read, and when to record.

This is a community plugin made by FluxVita Corporation. It is not made or endorsed by Google.

## Install

Until the plugin is listed in the Antigravity Marketplace, install it from this repository:

```sh
agy plugin install https://github.com/fluxvita/saveslot-antigravity-plugin
```

or from a local copy: `agy plugin install /path/to/saveslot-antigravity-plugin`. The plugin shows up in the Antigravity app and IDE under **Customizations → Installed** as well.

Then sign in: in Antigravity CLI, run `/plugin`, expand **saveslot** under **Installed** and choose **Sign in**; in the app, open the plugin under **Customizations → Installed**. A browser page opens: sign in to SaveSlot (or create a free account) and choose what Antigravity may do. Then ask "How much did I spend on food this month?"

## How Antigravity uses it

- **Reading**: when you ask about your own numbers, progress or past, or want a plan or summary built on them, it reads your records.
- **Recording**: what you ask it to record or correct, it records. When you mention a new fact that fits one of your tables, it records it without asking first and says in one line what it recorded, so you can have it changed or undone.
- **In group chats**: anywhere other people can read the replies, it uses SaveSlot only when you ask for it there.
- **Not recording**: questions, what-ifs, chat, and anything it only inferred stay out of your records. It never deletes in bulk; it undoes only entries you name one by one.

You can see and revoke the connection on the Agents page at https://app.saveslot.ai. Uninstalling the plugin does not revoke it; do that there.

## Update and uninstall

```sh
agy plugin install https://github.com/fluxvita/saveslot-antigravity-plugin   # again, for the latest version
agy plugin disable saveslot
agy plugin uninstall saveslot
```

## Troubleshooting

- **No SaveSlot tools**: `agy plugin list` should show `saveslot` enabled with one MCP server. If it is, sign in as above.
- **An authorization error**: the connection was revoked or expired. Sign in again.
- **Is the plugin itself right**: `agy plugin validate --strict /path/to/saveslot-antigravity-plugin` should pass with one skill and one MCP server.

## Privacy

The plugin stores nothing and sends nothing by itself. Only when Antigravity calls a SaveSlot tool does it reach the SaveSlot server, with the token from your sign-in. See https://saveslot.ai/privacy and https://saveslot.ai/terms.

## Contributing

To change the plugin or run its checks, see [DEVELOPMENT.md](DEVELOPMENT.md). How pull requests are made and reviewed is in [CONTRIBUTING](https://github.com/fluxvita/.github/blob/main/CONTRIBUTING.md).

## Support

support@saveslot.ai

## License

Apache-2.0
