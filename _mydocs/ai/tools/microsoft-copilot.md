---
layout:      page
title:       "Microsoft Copilot and Power BI Desktop"
menu_title:  "Microsoft Copilot"
description: "Why Microsoft Copilot is not one of the setup guides: as of December 2026 its Power BI Authoring plugin works on semantic models in Fabric workspaces, not on a model open in Power BI Desktop."
published:   true
order:       /05
modified:    2026-12-30
---
*This page explains why Microsoft Copilot does not have a setup guide in this section, what changed in December 2026, and what we will do when the situation changes again.*

**As of December 2026, Microsoft Copilot can create and modify the objects of a semantic model, but only in a Microsoft Fabric workspace.** It cannot reach a semantic model open in Power BI Desktop. For this reason, the courses and the guides of this section still rely on the other AI tools, which reach the model in Power BI Desktop through the local [Power BI Authoring MCP server](index.md).

This is not a judgment on the quality of Copilot. It is a difference in where the product can work today.

## What changed

- **The Copilot app has a new layout.** **Home** brings Chat and Cowork together. **Code** builds small apps and scripts. Microsoft announced this layout in September 2026, and it is rolling out gradually.
- **Copilot Cowork is generally available.** Microsoft announced general availability on June 16, 2026. Cowork runs long, multi-step tasks in the cloud for you.
- **Cowork has a Power BI Authoring plugin.** The plugin is called **Microsoft Power BI Authoring**, and it is published by Microsoft. It contains a connection, **Power BI Authoring MCP**, and a skill, **semantic-model-authoring**. The plugin description says that it creates, edits, and manages Power BI semantic models in Microsoft Fabric workspaces.

## Why this is not a Power BI Desktop setup

The Power BI Authoring MCP server has two deployment options:

| | Hosted (preview) | Local (generally available) |
| --- | --- | --- |
| Where it runs | Microsoft runs it as a remote endpoint | On your computer, as a `stdio` process |
| Semantic models in a Fabric workspace | yes | yes |
| A semantic model open in Power BI Desktop | **no** | yes |
| PBIP and TMDL files on disk | **no** | yes |

Cowork runs in the cloud, and its plugin connectors are remote servers. The plugin description and the hosted server describe the same scope: semantic models in Fabric workspaces. For this reason, we expect the plugin to use the hosted server. Microsoft does not state this explicitly for the plugin. Either way, the plugin cannot reach a model open in Power BI Desktop, so **Copilot cannot follow the exercises of the courses**. Use one of the clients in the [setup guides](index.md) instead.

The **Code** tab can run Local sessions on your computer, and it uses plugins from a desktop catalog. As of December 2026, Microsoft does not document a way to add a local `stdio` MCP server to Copilot Code. Copilot Code is also still rolling out. Until that changes, there is no documented path from the Copilot app to a model open in Power BI Desktop.

## If you want to try the plugin on a Fabric workspace

The plugin is outside the scope of the courses. If you want to try it on a semantic model in a Fabric workspace, check these requirements first:

- **A Microsoft 365 Copilot license**, and coverage under a Copilot Credits spending policy. Cowork bills each task in Copilot Credits.
- **A Power BI license**. The plugin page states this requirement.
- **Write permission** on the semantic model. With only Build permission, the server can only run DAX queries.
- **The Fabric tenant setting** *Users can use the Power BI Model Context Protocol server endpoint*, enabled by your Fabric administrator. The hosted server requires it.
- **The plugin available to you.** Administrators control plugin availability in the Microsoft 365 admin center, under **Agents** > **Tools**. A plugin that an administrator deploys is turned off by default, so you must turn it on.

To find the plugin:

1. Open the Microsoft Copilot app.
2. Select **Plugins**.
3. Select **Cowork**.
4. Search for `power bi authoring`.
5. Select **Microsoft Power BI Authoring** to open its page.

**The plugin is not available in every region.** In December 2026, in a tenant located in the European Union, the plugin page showed the message *This plugin isn't available in your region*, and the plugin was marked as unavailable. Microsoft does not document which regions are supported, or whether the tenant location, the user location, or the capacity region controls the availability. The Microsoft 365 admin center cannot scope plugin availability by country or region.

**Back up the model before you start.** Cowork asks for your approval before sensitive actions, such as sending an email. Microsoft does not document whether a write to a semantic model through this plugin asks for your approval.

## What Copilot does in Power BI Desktop

Copilot is also present in Power BI Desktop, and within its scope it is useful:

- **Ask data questions** about the model that is open, or about a semantic model reached with a live connection.
- **Write DAX queries** in the DAX query view, explain a query you wrote yourself, and explain a DAX function or concept.
- **Generate descriptions for measures** that already exist in the model.
- **Help with the report**, with summaries and narrative visuals on the canvas.

Copilot in Power BI Desktop does not act on the **structure** of the model. It does not create or modify tables, it does not create relationships, and it does not write a measure into the model on your behalf. In the DAX query view, Copilot can define a measure inside a query. That measure reaches the model only when **you** apply it, one measure at a time.

**Copilot in Power BI Desktop requires a Fabric capacity.** It has to be enabled at the tenant level and consumed from a workspace on a paid Fabric capacity (F2 or higher) or a Power BI Premium capacity (P1 or higher). A Pro licence alone is not enough. The other clients need an account with their own vendor, and none of them needs a Fabric capacity.

## We will update this page

Microsoft publishes the local Power BI Authoring MCP server and the Power BI Desktop Bridge, and the other clients use these components. The Cowork plugin already uses the same skill and the same tool set on Fabric workspaces.

**When a Copilot surface can use the local server, or otherwise reach a model open in Power BI Desktop, in a public preview open to everyone or in general availability, we will update this page**, and Copilot will get a setup guide like the others.

## Sources

- [Copilot Cowork is now generally available](https://www.microsoft.com/en-us/copilot/blog/2026/06/16/copilot-cowork-is-now-generally-available/): the general availability of Cowork, and its licensing and billing.
- [Introducing the new Copilot with Home, Code and Autopilot](https://blogs.microsoft.com/blog/2026/09/25/introducing-the-new-copilot-with-home-code-and-autopilot/): the new layout of the Copilot app.
- [Power BI Authoring MCP server](https://learn.microsoft.com/en-us/power-bi/developer/mcp/power-bi-authoring-mcp): the hosted and local options, what each one reaches, and the prerequisites.
- [Use plugins with Copilot Cowork](https://learn.microsoft.com/en-us/copilot/cowork/cowork-plugins) and [Manage plugins for Copilot Cowork](https://learn.microsoft.com/en-us/copilot/cowork/cowork-manage-plugins): how users add plugins, and how administrators control them.
- [Build plugins for Copilot Cowork](https://learn.microsoft.com/en-us/copilot/cowork/cowork-plugin-development): plugin connectors are remote servers.
- [Use Copilot Cowork](https://learn.microsoft.com/en-us/copilot/cowork/use-cowork): the approval of sensitive actions.
- [Copilot Code overview](https://learn.microsoft.com/en-us/copilot/code/overview) and [Copilot Code requirements](https://learn.microsoft.com/en-us/copilot/code/code-requirements): Local and Cloud sessions, plugins, and licensing.
- [Copilot in Power BI](https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-introduction): the capabilities and the requirements in Power BI Desktop.
- [Use Copilot with semantic models](https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-semantic-models): what Copilot does while you develop a model, and its limits.
- [What is the Power BI Desktop Bridge?](https://learn.microsoft.com/en-us/power-bi/developer/agentic/power-bi-desktop-bridge-overview): the Security setting and the operations it provides.

*The content of this page was verified in December 2026. This is the area of Power BI that changes fastest, so the linked documentation is the authority.*
