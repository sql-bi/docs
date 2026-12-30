---
layout:      page
title:       "AI hosts for Power BI Desktop: a comparison"
menu_title:  "Comparison of the clients"
description: "How twelve AI clients install on Windows, how each one registers the Power BI Authoring MCP server, and which of them can run the Power BI report authoring skill."
published:   true
order:       /00
modified:    2026-12-30
---
*This article compares the AI clients that connect to Power BI Desktop through the Power BI Authoring MCP server on Windows, to choose one before starting a setup.*

MCP stands for Model Context Protocol. The **Power BI Authoring MCP server** is the same npm package in every row of the tables below, `@microsoft/powerbi-modeling-mcp`, started with `npx` as a local process. What changes between the clients is how you declare it, how you approve what it does, and whether the client can also run the **Power BI report authoring skill**, which works on the report of a PBIP project. PBIP stands for Power BI Project.

All twelve clients support a local MCP server on Windows. **Node.js** is a requirement in every row, because the server is started with `npx`.

## At a glance

| | Client | Plan | Model edit | Report edit |
|---|---|---|---|---|
| <img src="images/openai.png" alt="OpenAI" width="18" height="18" class="naked nozoom nomargin"> | ChatGPT desktop app | paid | yes | plugin |
| <img src="images/openai.png" alt="OpenAI" width="18" height="18" class="naked nozoom nomargin"> | Codex CLI | paid | yes | plugin |
| <img src="images/anthropic.jpg" alt="Anthropic" width="18" height="18" class="naked nozoom nomargin"> | Claude Code Desktop | paid | yes | plugin |
| <img src="images/anthropic.jpg" alt="Anthropic" width="18" height="18" class="naked nozoom nomargin"> | Claude Code | paid | yes | plugin |
| <img src="images/vscode.png" alt="Visual Studio Code" width="18" height="18" class="naked nozoom nomargin"> | Visual Studio Code | free | yes | plugin |
| <img src="images/github.svg" alt="GitHub" width="18" height="18" class="naked nozoom nomargin"> | GitHub Copilot CLI | free | yes | plugin |
| <img src="images/antigravity.png" alt="Google Antigravity" width="18" height="18" class="naked nozoom nomargin"> | Google Antigravity | free | yes | manual |
| <img src="images/grok.svg" alt="Grok" width="18" height="18" class="naked nozoom nomargin"> | Grok Build | free | yes | plugin |
| <img src="images/grok.svg" alt="Grok" width="18" height="18" class="naked nozoom nomargin"> | Grok Build desktop app | free | yes | manual |
| <img src="images/kiro.svg" alt="Kiro" width="18" height="18" class="naked nozoom nomargin"> | Kiro | free | yes | manual |
| <img src="images/qwen.png" alt="Qwen" width="18" height="18" class="naked nozoom nomargin"> | Qwen Code | paid | yes | manual |
| <img src="images/meta.svg" alt="Meta" width="18" height="18" class="naked nozoom nomargin"> | Muse Code | paid | yes | manual |

**Plan**: the account that the client requires to use an MCP server; the free plans have limits: weekly rate limits for Google Antigravity, monthly credits for Kiro, and an allowance of GitHub AI Credits for Copilot Free, used by Visual Studio Code and GitHub Copilot CLI. **Model edit**: the semantic model, through the Power BI Authoring MCP server. **Report edit**: the report of a PBIP project, through the report authoring skill, installed from a plugin marketplace (*plugin*) or with a manual copy of the skill folders (*manual*). The sections below detail every column.

## Installation and account

| Client | Microsoft Store | Other installation on Windows | Account |
|---|---|---|---|
| GitHub Copilot CLI | no | `npm install -g @github/copilot`, or `winget install GitHub.Copilot` | GitHub, Copilot Free included |
| Visual Studio Code | **yes** | download from code.visualstudio.com, or `winget install Microsoft.VisualStudioCode` | GitHub, Copilot Free included |
| ChatGPT desktop app | **yes**, identifier `9PLM9XGG6VKS` | download from chatgpt.com | ChatGPT, paid plan |
| Codex CLI | no | installer of OpenAI, `winget install -e --id OpenAI.Codex`, or `npm install -g @openai/codex` | ChatGPT, paid plan |
| Claude Code Desktop | **yes**, identifier `9P6K58THS811` | download from claude.com, or `winget install -e --id Anthropic.Claude` | Claude, Pro or higher |
| Claude Code | no | installer of Anthropic, `winget install Anthropic.ClaudeCode`, or `npm install -g @anthropic-ai/claude-code` | Claude, Pro or higher |
| Google Antigravity | no | download from antigravity.google/download, or `winget install -e --id Google.Antigravity` | personal Google account, free with weekly rate limits |
| Grok Build | no | `irm https://x.ai/cli/unified/install.ps1 \| iex` (unified CLI, version 2); `winget install xAI.GrokBuild` and `npm install -g @xai-official/grok` still install the earlier 1.x CLI | Grok Build account, free plan included, or SpaceXSI API key with credits |
| Grok Build desktop app | no | download from cursor.com/download, or `winget install --id Anysphere.Cursor --exact --scope user` | Grok Build account, free plan included |
| Kiro | no | download from kiro.dev, or `winget install -e --id Amazon.Kiro` | GitHub, Google, or AWS, free plan included |
| Qwen Code | no | installer of the project, or `npm install -g @qwen-code/qwen-code@latest` | Qwen Plus or Pro subscription, or paid key of a supported provider |
| Muse Code | no | installer of Meta, `irm https://dev.meta.ai/install.ps1 \| iex` | Meta, Muse Code subscription, or Meta Model API key with pay-as-you-go billing |

Three of the twelve are published in the Microsoft Store. Nine of them are on WinGet, and five are npm packages, so a machine without administrator rights installs most of them in the user profile.

## Registration of the MCP server

| Client | Command | Configuration file | Format |
|---|---|---|---|
| GitHub Copilot CLI | `copilot mcp add` | `%USERPROFILE%\.copilot\mcp-config.json` | JSON |
| Visual Studio Code | the extension registers the server | `.mcp.json` in the workspace, or `%USERPROFILE%\.copilot\mcp-config.json`. The older `.vscode\mcp.json` still works. | JSON |
| ChatGPT desktop app | installed with the powerbi-authoring plugin | `%USERPROFILE%\.codex\config.toml` | TOML |
| Codex CLI | `codex mcp add` | `%USERPROFILE%\.codex\config.toml` | TOML |
| Claude Code Desktop | the Connectors panel | `%USERPROFILE%\.claude.json` | JSON |
| Claude Code | `claude mcp add` | `%USERPROFILE%\.claude.json` | JSON |
| Google Antigravity | the MCP Servers panel | `%USERPROFILE%\.gemini\config\mcp_config.json` | JSON |
| Grok Build | `grok mcp add` | `%USERPROFILE%\.grok\config.toml` | TOML |
| Grok Build desktop app | the file `mcp.json` | `%USERPROFILE%\.cursor\mcp.json` | JSON |
| Kiro | the MCP Servers panel | `%USERPROFILE%\.kiro\settings\mcp.json` | JSON |
| Qwen Code | `qwen mcp add` | `%USERPROFILE%\.qwen\settings.json` | JSON |
| Muse Code | `muse mcp add` | `%USERPROFILE%\.config\muse\settings.json` | JSON |

Every manual registration in the guides includes the `--accepteula` argument, which accepts the [license terms](https://go.microsoft.com/fwlink/?LinkId=2381247) of the server. Version 1.0 and later of the server require this acceptance before the first use. The ChatGPT desktop app installs the server with the **powerbi-authoring** plugin, which does not include that argument. Accept the license terms in the chat.

Every client also reads a configuration of the project, in the folder you open, with a name that changes between them. The user scope is the simplest choice for a first setup, because it does not depend on the folder.

One difference is worth knowing before a long debugging session: **Google Antigravity does not inherit the path of your terminal**, because it is a desktop application, so a server declared with a bare `npx` can fail to start without a message that explains it. **Grok Build** goes in the opposite direction and also reads the MCP servers declared for Claude Code, so a server can be active without appearing in its own file.

## The report authoring skill

The report layer requires the **powerbi-authoring** plugin, published by Microsoft in the skills-for-fabric repository. Some clients install it from a plugin marketplace, the others need a manual copy of the skill folders.

| Client | Installation of the skill | Documented by Microsoft |
|---|---|---|
| GitHub Copilot CLI | `/plugin marketplace add` and `/plugin install` | yes |
| Visual Studio Code | Git, the marketplace declared in the `chat.plugins.marketplaces` setting, then **Browse Agent Plugins** from the `@agentPlugins` search in the Extensions view | partially |
| Claude Code | `/plugin marketplace add` and `/plugin install` | yes |
| Claude Code Desktop | the marketplace declared in the settings, then the plugin panel | partially |
| Grok Build | the marketplace of Claude Code, read without any setting | no |
| Grok Build desktop app | copy in `.agents\skills` | no |
| ChatGPT desktop app | **Add a marketplace** in Plugins, then **+** next to **powerbi-authoring**; the plugin also installs the MCP server | no |
| Codex CLI | `codex plugin marketplace add` and `codex plugin add` | no |
| Google Antigravity | copy in `.gemini\config\skills`, or in `.agents\skills` | no |
| Kiro | copy in `.kiro\skills` | no |
| Qwen Code | copy in `.qwen\skills` | no |
| Muse Code | copy in `.agents\skills`; the plugin commands of Muse Code do not install **powerbi-authoring** | no |

The skills use the same `SKILL.md` format in every client, which is why the manual copy works at all. The ChatGPT desktop app row and the Codex plugin commands in the Codex CLI row are documented by OpenAI, not by Microsoft. The other rows marked as not documented are combinations that nobody tests: they can stop working with any update of the repository.

Two tools complete the report layer in every client, and they are installed with npm:

```text
npm install -g @microsoft/powerbi-report-authoring-cli@latest @microsoft/powerbi-desktop-bridge-cli@latest
```

## How to choose

- **The shortest path to the report layer** is GitHub Copilot CLI, Claude Code, or Codex CLI, because the plugin installs with two commands. Microsoft documents the first two. The ChatGPT desktop app adds the marketplace and installs **powerbi-authoring** from **Plugins**, and the plugin also installs the MCP server.
- **The shortest path to the semantic model only** is any of the twelve. The prompt that connects to Power BI Desktop is the same everywhere.
- **On a managed machine without administrator rights**, prefer a client that installs in the user profile: the npm packages, the installers of Anthropic, OpenAI, Meta, and SpaceXSI, and the Microsoft Store version of the ChatGPT desktop app.
- **If you already use Claude Code**, Grok Build reuses its configuration, including the marketplaces and the MCP servers.
- **If you want to see the state of the connection**, Google Antigravity, Kiro, and the Claude desktop application show it in a panel, the command-line clients show it with a command.

## Limitations

- The MCP server operates on the **semantic model**, not on the report.
- The report authoring skill operates on **PBIP projects in PBIR format**, not on a `.pbix` file. PBIR stands for Power BI enhanced report format.
- Model metadata does not stay local: table names, column names, measure definitions, and query results are sent to the language model of the service you signed in to.
- The local MCP server is **generally available**. The report authoring skill and the Power BI Desktop Bridge are newer, and their behavior and tools can still change.
- The plans and the free quotas of these services change often. The tables report what the vendors published, and the linked pages are the authority.

## References

- [What are the Power BI MCP servers?](https://learn.microsoft.com/en-us/power-bi/developer/mcp/mcp-servers-overview): the comparison between the local and the remote server.
- [microsoft/powerbi-modeling-mcp](https://github.com/microsoft/powerbi-modeling-mcp): repository, configuration reference, and the complete list of tools.
- [Power BI report authoring skill](https://learn.microsoft.com/en-us/power-bi/developer/agentic/power-bi-report-skill-overview): what the skill does and its limits.
- [Install Skills for Fabric](https://learn.microsoft.com/en-us/fabric/fundamentals/skills-for-fabric-install): the clients for which Microsoft documents the installation.
- [microsoft/skills-for-fabric](https://github.com/microsoft/skills-for-fabric): the repository that publishes the skills.
- [Adding MCP servers for GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-mcp-servers): the configuration of the first row.
- [MCP servers in Codex](https://learn.chatgpt.com/docs/extend/mcp): the configuration shared by Codex CLI and the ChatGPT desktop app.
- [MCP servers in Claude Code](https://code.claude.com/docs/en/mcp): the scopes and the JSON schema.
- [MCP in Google Antigravity](https://antigravity.google/docs/mcp/): the configuration files, the JSON schema, and every property.
- [MCP servers in Grok Build](https://docs.grok.com/build/features/mcp-servers): the TOML configuration and the compatibility with Claude Code.
- [MCP in the Grok Build desktop app](https://docs.grok.com/build/agents-window/mcp): the file `mcp.json`, its locations, and the approval of a tool.
- [MCP configuration in Kiro](https://kiro.dev/docs/mcp/configuration/): the two files and every property.
- [MCP servers in Qwen Code](https://qwenlm.github.io/qwen-code-docs/en/users/features/mcp/): the JSON schema and the approval of a project server.
- [MCP servers in Muse Code](https://dev.meta.ai/docs/muse-code/extending): the settings file, the transports, and the approval of a read-only tool.

*The content of this article was verified in September 2026. Command names, installation channels, and plan boundaries change often in this area, so the linked documentation is the authority.*
