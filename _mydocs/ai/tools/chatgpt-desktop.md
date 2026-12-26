---
layout:      page
title:       "Set up the ChatGPT desktop app for agentic development with Power BI Desktop"
menu_title:  "ChatGPT desktop app"
description: "How to configure the ChatGPT desktop app and the powerbi-authoring plugin, so that the Power BI Authoring MCP server and the report skills can modify a semantic model and a report with an AI agent."
published:   true
order:       /10
modified:    2026-11-18
---
*This article describes how to configure the ChatGPT desktop app so that an AI agent can read and modify a Power BI semantic model open in Power BI Desktop, and the report of a Power BI project.*

The only requirement we assume is **Power BI Desktop**, already installed. Everything else is part of this setup.

Sample model used in all the steps: **[ContosoDemo10k.zip](https://www.sqlbi.com/wp-content/uploads/ContosoDemo10k.zip)**. Please, download it before you start.

At the end you have an agent in a window that reads and writes the semantic model, and that also creates and validates report pages.

One clarification on the application, because two of them carry a similar name. This article covers the **new ChatGPT desktop app**, the one that contains the Chat, Work, and Codex surfaces in a single window. It replaced the separate Codex application, and the previous desktop application was renamed **ChatGPT Classic**. ChatGPT Classic does not run agents on your machine, so it is not the application to install here.

## Requirements

- **Power BI Desktop**, installed.
- **[Node.js](https://nodejs.org/en/download) 22 or later**. The Power BI Authoring MCP server is started with `npx`, which is part of Node.js. A new machine does not have it, so step 1 installs it.
- **Windows 10 version 1809 or later**, and WinGet available on the machine. The application uses them to prepare its sandbox.
- A **ChatGPT account with a paid plan**, Plus, Pro, Business, or Enterprise. The plans page lists MCP only for these plans. The Free and Go plans give limited access to Codex in the desktop app, subject to rollout, but they do not include MCP. Check the [plans page](https://learn.chatgpt.com/docs/pricing) before you start.
- **[Git for Windows](https://git-scm.com/downloads/win)**. The plugin marketplace is downloaded with `git`, and Windows does not include it. Step 5 installs it.
- **Acceptance of the [license terms](https://go.microsoft.com/fwlink/?LinkId=2381247) of the Power BI Authoring MCP server**, once. Version 1.0 and later require it. The plugin does not include the `--accepteula` argument. Accept the license terms in the chat, as the step that connects to Power BI Desktop shows.
- **Write permission** on any semantic model you modify. The MCP server follows the same rules as the Power BI external tools.

MCP stands for Model Context Protocol. The **Power BI Authoring MCP server** runs on your machine and connects to Power BI Desktop like an external tool. The ChatGPT desktop app is the client that hosts the agent, and it starts the server as a local process.

> Back up your model before an agent writes to it. The plugin starts the MCP server with write operations enabled. Work on a copy of the `.pbix` file, or of the PBIP project. With the sample model, extract the archive again if something goes wrong.

**If your organization manages ChatGPT centrally**, an administrator can restrict the MCP servers with an allow list, and can disable them completely. In that case the configuration below is accepted and no tool appears.

## Step 1: install Node.js

A new installation of Windows does not have it. `npm` and `npx` are part of Node.js, and the Power BI Authoring MCP server is started with `npx`.

### Open the command prompt

Several steps of this article ask you to type a command. Windows has two programs that run the commands, and they are not interchangeable:

- The **command prompt**. Press `Windows+R`, type `cmd`, and press Enter. The window shows a folder path followed by `>`.
- **PowerShell**. Press `Windows+R`, type `powershell`, and press Enter. The line starts with `PS`.

Every command of this article says which of the two to use. To open a window already positioned in a folder, open that folder in File Explorer, type `cmd` in the address bar, and press Enter. When an installation asks for administrator rights, find **Command Prompt** in the Start menu, right-click it, and choose **Run as administrator**.

### Install Node.js

Choose one of the two methods. LTS stands for Long Term Support.

<!-- options -->
**Option 1: WinGet.** In the **command prompt**:

```text
winget install --id OpenJS.NodeJS.LTS --source winget
```
<video src="videos/AIsetup-NodeJS.mp4" 
 autoplay loop muted width="500"></video>

**Option 2: the installer.** Download it from [nodejs.org/en/download](https://nodejs.org/en/download) and run it.

<!-- /options -->

Both methods write in the folders of the machine, so they ask for administrator rights. If you do not have them, use one of the options at the end of this step.

Close the command prompt and open it again, so that it reads the updated path. Then verify the installation, in the **command prompt**:

```text
node --version
```

The command returns the version you installed. The LTS installer provides 22 or later.

### Install Node.js without administrator rights

<!-- options -->
These are options, not a replacement of the installer. Use one of them when the machine is managed and you do not have administrator rights. Each one writes in your user profile, and each one provides `npm` and `npx`.

**Option 1: the standalone binary.** The [download page](https://nodejs.org/en/download) offers a standalone archive besides the installer. Extract it in a folder of your user profile, for example `%LOCALAPPDATA%\nodejs`, and add that folder to the `Path` variable of the user, in **Settings > System > About > Advanced system settings > Environment variables**. Nothing else is installed.

**Option 2: fnm, the Fast Node Manager.** It installs and switches the versions of Node.js in your user profile. Install fnm with WinGet, in the **command prompt**:

```text
winget install Schniz.fnm
```

Add this line to your **PowerShell** profile, so that every session finds Node.js. The command `notepad $PROFILE`, typed in PowerShell, opens that file:

```text
fnm env --use-on-cd --shell powershell | Out-String | Invoke-Expression
```

Open a new **PowerShell** window, install the LTS version, and read the version number it installed:

```text
fnm install --lts
```

```text
fnm list
```

Then set that version as the default, replacing `<version>` with the number of the LTS entry of the list:

```text
fnm default <version>
```

**Option 3: Scoop.** It is a package manager that installs in `%USERPROFILE%\scoop`. Install it in **PowerShell**, in a window that is not elevated:

```text
irm get.scoop.sh | iex
```

Then install Node.js, in the same **PowerShell** window:

```text
scoop install nodejs-lts
```
<!-- /options -->

With any of the three options, close the window, open a **command prompt**, and verify with `node --version` and `npm --version`.

## Step 2: install the ChatGPT desktop app

The application is published in the **Microsoft Store**, which requires no administrator rights.

<!-- options -->
Choose one of the two methods.

**Option 1: the Store.** Open [apps.microsoft.com/detail/9plm9xgg6vks](https://apps.microsoft.com/detail/9plm9xgg6vks) and install the application from there. The web page [chatgpt.com/features/desktop](https://chatgpt.com/features/desktop/) leads to the same product.

<video src="videos/AIsetup-ChatGPT-Microsoft-Store.mp4" 
 autoplay loop muted width="500"></video>
 
**Option 2: WinGet.** In the **command prompt**:

```text
winget install --id 9PLM9XGG6VKS -s msstore
```
<!-- /options -->

Please, use the product identifier `9PLM9XGG6VKS`. The Store contains a second listing, **ChatGPT Classic**, with the identifier `9NT1R1C2HH7J`, which is the previous application and does not run agents on your machine.

The application runs natively on Windows, in PowerShell. The Windows Subsystem for Linux, version 2, is an option you can configure later.

## Step 3: open the sample model

1. Download **[ContosoDemo10k.zip](https://www.sqlbi.com/wp-content/uploads/ContosoDemo10k.zip)**.
2. **Extract the archive** in a local folder, for example `C:\Demo`. Please, do not open the file directly from the compressed folder.
3. Open **ContosoDemo10k.pbix** in Power BI Desktop and leave Power BI Desktop open.

The title bar shows **ContosoDemo10k**. You use that name in step 6.

<video src="videos/AIsetup-CopyContosoDemo.mp4" 
 autoplay loop muted width="500"></video>

## Step 4: open the application and sign in

1. Start the **ChatGPT desktop application** from the Start menu.
2. Sign in with your ChatGPT account.
3. Open the folder of the sample, for example `C:\Demo`. The folder you open becomes the workspace of the session, and the agent writes only inside it.

Use the **Codex** or the **Work** surface for all the sessions of this guide. The **Chat** surface does not show the tools of a local MCP server, such as the Power BI Authoring MCP server.

Below the box where you write, an option controls the checkpoints. In Codex, the default is **Approve for me**, where an automatic reviewer evaluates the approval requests. Select **Ask for approval** for this setup, so that you confirm each write yourself.

The permission profiles are three: `read-only`, `workspace`, which allows the writes inside the folder you opened, and `danger-full-access`, which removes the limits. The second one is the profile of this setup.

<video src="videos/AIsetup-ChatGPT-login.mp4" 
 autoplay loop muted width="500"></video>

## Step 5: install the powerbi-authoring plugin

The **powerbi-authoring** plugin of the [skills-for-fabric](https://github.com/microsoft/skills-for-fabric) marketplace, published by Microsoft, installs the skills and the Power BI Authoring MCP server together. You install only this plugin. You do not register the server by hand. You do not install the other plugins of the marketplace.

The plugin contains two skills: `semantic-model-authoring`, for the semantic model, and `powerbi-report-cli`, for the report. In the application their names are **Semantic Model Authoring** and **Powerbi Report CLI**. Since version 0.3.17 of the marketplace, `powerbi-report-cli` replaces the four separate report skills (planning, design, authoring, and management). It selects the correct mode from your request.

**Git is required for this step.** The marketplace is downloaded with `git`, and Windows does not include it. Install it, then close the command prompt and open it again.

<!-- options -->
Choose one of the two methods.

**Option 1: the installer.** Download it from [git-scm.com/downloads/win](https://git-scm.com/downloads/win) and run it.

**Option 2: WinGet.** In the **command prompt**:

```text
winget install --id Git.Git --source winget
```

<video src="videos/AIsetup-skill-tools-install.mp4" 
 autoplay loop muted width="500"></video>
 
<!-- /options -->

Then add the marketplace and install the **powerbi-authoring** plugin.

1. Open **Plugins**.
2. Select **Add**, then select **Add a marketplace**. The **Add plugin marketplace** dialog opens.
3. In **Source**, enter `microsoft/skills-for-fabric`. Leave **Git ref** and **Sparse paths** empty.
4. Select **Add marketplace**.
5. On the Plugins page, find the **fabric-collection** section. The section lists **fabric-skills**, **skills-for-fabric**, **fabric-authoring**, **fabric-consumption**, **fabric-operations**, and **powerbi-authoring**. Do not install the other plugins.
6. Select **+** next to **powerbi-authoring**. Wait until the installation completes, and the **Installing** label goes away.
7. Open **powerbi-authoring** to check it. The page shows **MCP servers 1**, with **Powerbi-modeling-mcp**, and **Skills 2**, with **Powerbi Report CLI** and **Semantic Model Authoring**. You can also ask the agent to list the skills it can use.
8. Optional. Select the **MCPs** tab. The **From plugins** list includes `powerbi-modeling-mcp`. The **Servers** list is for the servers that you add by hand.

The plugin starts the MCP server without `--readonly`. The server can write to the semantic model. Work on a copy of the `.pbix` file, or of the PBIP project, and save a backup first.

You can also add the marketplace and install the plugin with Codex CLI, as the [Codex CLI guide](codex-cli.md) shows.

**Fallback: the skills folder.** If you cannot add the marketplace or install the plugin from the application, the application also discovers the skills in `%USERPROFILE%\.agents\skills`, in the same `SKILL.md` format used by the repository. Clone the repository and copy the folders, in the **command prompt**:

```text
git clone https://github.com/microsoft/skills-for-fabric.git C:\Demo\skills-for-fabric
```

```text
xcopy /E /I "C:\Demo\skills-for-fabric\plugins\powerbi-authoring\skills" "%USERPROFILE%\.agents\skills"
```

Please, verify the folder names in the repository before you copy, because the layout changes between versions. The repository also has a `skills` folder in its root, which contains all the skills of the collection. The two skills of the plugin are the ones in the folder of the plugin. Restart the application, and ask the agent to list the skills it can use.

<video src="videos/AIsetup-skill-repo-clone.mp4" 
 autoplay loop muted width="500"></video>

This fallback is not documented by Microsoft or by OpenAI, and it can stop working with any update of the repository. Treat it as a manual installation and verify the result on the sample before you use it on a model that matters. This fallback does not install the MCP server. To register the server by hand, see [Register the MCP server manually](#register-the-mcp-server-manually).

## Step 6: connect to Power BI Desktop

Send this prompt:

```text
Connect to 'ContosoDemo10k' in Power BI Desktop
```

The answer reports the model name and an active connection. The first call to the MCP server raises a confirmation prompt. Read it: it is the only checkpoint before a change.

<video src="videos/AIsetup-ChatGPT-connect-PbiDesktop.mp4" 
 autoplay loop muted width="500"></video>

{% include ai/mcp-eula-connect-note.md %}

## Step 7: verify the connection

Send these two prompts to the agent, one after the other:

```text
List the tables and their row counts
Show me the relationships in the model
```

Both answers arrive in a few seconds. The chain works: the ChatGPT desktop app, MCP server, Power BI Desktop.

<video src="videos/AIsetup-ChatGPT-verify-connection.mp4" 
 autoplay loop muted width="500"></video>

## Step 8: modify the model

Send this prompt:

```text
Create a measure that returns the Sales Amount of the previous year using the same format of the original measure.
```

The measure appears in Power BI Desktop without a refresh. Each write operation raises a confirmation prompt, if **Ask for approval** is active. The same approach applies to bulk operations, like format strings and display folders on hundreds of objects in a single request.

<video src="videos/AIsetup-ChatGPT-mcp-create-measure.mp4" 
 autoplay loop muted width="500"></video>

## Step 9: prepare Power BI Desktop for the report layer

The MCP server operates on the semantic model. The report layer uses the **Powerbi Report CLI** skill, which you installed with the plugin. It works only on **PBIP** files in **PBIR** format. PBIP stands for Power BI Project, PBIR for Power BI enhanced report format. The skill cannot modify a `.pbix` file.

PBIP and PBIR are generally available, and PBIR is the default report format. They do not require a preview feature.

The report authoring skill also uses the **Power BI Desktop Bridge**, which is enabled by default. Open **File > Options and settings > Options > Security** and, under **Desktop Bridge**, verify that **Enable external tool access to Power BI Desktop through secure local APIs** is checked. The report authoring skill uses it to reload the project and to capture a screenshot of a page, so that the agent verifies its own work.

If you change this setting, restart Power BI Desktop.

## Step 10: save the sample as a project

Use **File > Save as** and choose the **Power BI Project (\*.pbip)** file type. Power BI Desktop creates this structure:

```text
ContosoDemo10k.pbip
ContosoDemo10k.SemanticModel/
ContosoDemo10k.Report/
.gitignore
```

The model is a set of **TMDL** files (Tabular Model Definition Language) and the report is a set of JSON files. Put the folder under source control and commit a baseline, so to undo a wrong operation with one command.

<video src="videos/AIsetup-PowerBI-save-as-PBIP.mp4" 
 autoplay loop muted width="500"></video>
 
## Step 11: install the report command-line tools

The skills call two command-line tools. Install them in the **command prompt**:

```text
npm install -g @microsoft/powerbi-report-authoring-cli@latest @microsoft/powerbi-desktop-bridge-cli@latest
```

## Step 12: connect the agent to the project

Open the folder that contains the `.pbip` file as the workspace of the session, so that the agent sees both the model folder and the report folder. Then send this prompt:

```text
Open semantic model from PBIP folder 'C:\Demo\ContosoDemo10k.SemanticModel'
```

The MCP server manages the semantic model folder. The authoring skill reads and writes the report folder as files.

<video src="videos/AIsetup-ChatGPT-connect-PBIP.mp4" 
 autoplay loop muted width="500"></video>
 
## Step 13: create a report page

```text
Create a report page with a line chart showing Sales Amount by Quarter, and a card showing the Sales Amount of the last year that has data.
```

Then ask the agent to validate the report, which checks the structure of the PBIR files, and open the `.pbip` file in Power BI Desktop. Review the final result.

<video src="videos/AIsetup-ChatGPT-create-report.mp4" 
 autoplay loop muted width="500"></video>
 
**NOTE: Save any manual change in Power BI Desktop before the agent iterates.** The agent reads the files on disk and does not see the unsaved state. Editing in both places at the same time loses one set of changes.

The examples in the documentation use cards, bar charts, clustered column charts, tables, KPI cards, and slicers, and the skill converts the legacy `card` and `matrix` visuals into the modern `cardVisual` and `pivotTable`. There is no published list of the supported visuals, so expect some trial and error. Q&A, Bing maps, and filled maps are announced for deprecation, and Microsoft recommends avoiding them.

## Configuration options

If you register the server by hand, the command-line arguments of the MCP server go at the end of the command in the dialog of the application, or in the `args` array of the TOML section.

| Option | Default | Description |
|---|---|---|
| `--start` | required | Starts the server. |
| `--accepteula` | | Accepts the license terms of the server. Version 1.0 and later require the acceptance before the first use. |
| `--readwrite` | enabled | Allows write operations, each one with a confirmation. |
| `--readonly` | | Blocks all the write operations. |
| `--compatibility` | `PowerBI` | Set it to `Full` for Analysis Services databases. |
| `--authmode` | `interactive` | Set it to `serviceprincipal` for unattended scenarios. |

For the service principal authentication, set `AZURE_CLIENT_ID` and `AZURE_TENANT_ID` in the environment of the server, with either `AZURE_CLIENT_SECRET` or `AZURE_CLIENT_CERTIFICATE_PATH`.

The plugin does not include `--readonly` or `--accepteula`. If you register the server by hand, you can add these arguments, as in [Register the MCP server manually](#register-the-mcp-server-manually). To accept the license terms of the plugin server, tell the agent that you accept them, as the step that connects to Power BI Desktop shows.

## Register the MCP server manually

Use this section only if you do not install the **powerbi-authoring** plugin. The plugin already installs the server.

1. Open **Plugins**, and select the **MCPs** tab.
2. Select **Add server**. As an alternative, select **Add**, then select **Add MCP server**.
3. The **Connect to a custom MCP** dialog opens. In **Name**, enter `powerbi-modeling-mcp`. You cannot change the name after you select **Save**.
4. In **Type**, select **STDIO**.
5. In **Command to launch**, enter this command. It is not typed in the command prompt. The application runs it:

   `C:\Program Files\nodejs\npx.cmd`

6. Under **Arguments**, select **Add argument** once for each of these values, and enter one argument in each field:

   - `-y`
   - `@microsoft/powerbi-modeling-mcp@latest`
   - `--start`
   - `--accepteula`
   - `--readonly`

7. Select **Save**.

{% include ai/mcp-eula-snippet-note.md %}

The `--readonly` argument blocks every write operation. We suggest it for the first session, so that a wrong prompt cannot modify anything.

The application writes the entry in `%USERPROFILE%\.codex\config.toml`, and you can edit that file directly:

```toml
[mcp_servers.powerbi-modeling-mcp]
command = "npx"
args = ["-y", "@microsoft/powerbi-modeling-mcp@latest", "--start", "--accepteula", "--readonly"]
startup_timeout_sec = 60
```

The default timeout is 10 seconds, and the first start of `npx` downloads the package, so raise it as in the example. Restart the server after an edit of the file.

To allow the writes, open the server from the **MCPs** tab, in the **Servers** list, remove `--readonly` from the arguments, and select **Save**. In the file, remove the same argument from the `args` array. Then select **File/Quit ChatGPT**, start the application again, and connect again, as in step 6.

<video src="videos/AIsetup-ChatGPT-mcp-server.mp4" 
 autoplay loop muted width="500"></video>

<video src="videos/AIsetup-ChatGPT-mcp-enable-write.mp4" 
 autoplay loop muted width="500"></video>

## Alternative installation methods

**Manual installation.** Download the VSIX package of the Visual Studio Code extension of the MCP server, rename it with the `.zip` extension, extract it, and configure the path of the executable. This avoids the download that `npx` performs at every start:

```toml
[mcp_servers.powerbi-modeling-mcp]
command = "C:\\MCPServers\\PowerBIModelingMCP\\extension\\server\\powerbi-modeling-mcp.exe"
args = ["--start", "--accepteula"]
```

**If `npx` does not start on Windows**, use the command interpreter as the launcher, and declare the variables the server needs:

```toml
[mcp_servers.powerbi-modeling-mcp]
command = "cmd"
args = ["/c", "npx", "-y", "@microsoft/powerbi-modeling-mcp@latest", "--start", "--accepteula"]
```

The `npx` command is a `.cmd` script on Windows, and a process that starts it without a shell can fail to find it. A server started by this application does not always inherit the variables of the user, so the absolute path of the executable is the most reliable form.

{% include ai/mcp-eula-snippet-note.md %}

## Limitations

- The MCP server operates on the **semantic model**, not on the report.
- The report authoring skill operates on **PBIP projects in PBIR format**, not on a `.pbix` file.
- Neither of them can do anything your permissions do not allow, because they operate with your identity.
- Model metadata does not stay local: table names, column names, measure definitions, and query results are sent to the language model of the service you signed in to.
- The local MCP server is **generally available**. The report authoring skill and the Power BI Desktop Bridge are newer, and their behavior and tools can still change.
- The agent proposes and executes. The review is your responsibility.
- Some permission modes run the session without access to the network, and a server that calls a remote service fails in that mode.

## Troubleshooting

{% include ai/mcp-eula-troubleshooting.md %}

**The Store installs the wrong application.**
Use the identifier `9PLM9XGG6VKS`. The identifier `9NT1R1C2HH7J` is ChatGPT Classic, the previous application.

**The MCP server does not appear in the list of tools.**
Open **Plugins**, select the **MCPs** tab, and verify that the entry exists in the **From plugins** list, or in the **Servers** list, and is not disabled. Then verify that your plan includes MCP, and that your organization does not restrict the servers.

**The agent does not see the MCP server, but the entry exists in the MCPs tab.**
Verify the surface of the session. The **Chat** surface does not show the tools of a local MCP server. Start the session in the **Codex** or the **Work** surface.

**The server times out at the start.**
Raise `startup_timeout_sec` in the TOML section. The default is 10 seconds, which is not enough for the first download of the package.

**The server does not start and the error mentions `npx` or a missing variable.**
A server started by this application does not always inherit the environment of the user. Use the `cmd` form, or the absolute path of the executable, as in the alternative installation methods.

**The `npm` or the `npx` command is not found.**
Node.js is not installed, or the terminal was opened before the installation. Close the terminal, open it again, and run `node --version`. See step 1.

**The `git` command is not found.**
Git is not installed, or the command prompt was opened before the installation. Install Git for Windows as in step 5, then close the command prompt and open it again.

**The server starts and provides no tools.**
Verify that Node.js is installed and that `npx` runs. The first start downloads the package, so it takes longer than the following ones. Run `npx -y @microsoft/powerbi-modeling-mcp@latest --help` once in the **command prompt**, so that the package is already in the cache.

**Cannot connect to Power BI Desktop.**
The file must be open, and the name in the prompt must match the title bar: `ContosoDemo10k`, not `ContosoDemo10k.pbix`. After a restart of Power BI Desktop the port changes. Connect again.

**The write operations are rejected.**
You need write permission on the model. The plugin starts the server without `--readonly`. If you registered the server by hand with `--readonly`, remove that argument, as in [Register the MCP server manually](#register-the-mcp-server-manually).

**The agent reports that a command is not available when it validates the report.**
Install the two command-line tools of step 11, `@microsoft/powerbi-report-authoring-cli` and `@microsoft/powerbi-desktop-bridge-cli`, then restart the client.

**The report authoring skill does not modify the report.**
It requires PBIP in PBIR format. Make a change in Power BI Desktop and save the project again. Power BI converts a project in the older PBIR-Legacy format to PBIR when you save it. Versions of Power BI Desktop released before September 2026 still require the **Power BI Project (.pbip) save option** and **Store reports using enhanced metadata format (PBIR)** preview features. Update Power BI Desktop, or enable these two preview features.

**The report changes do not appear in Power BI Desktop.**
Reload the project. Power BI Desktop shows the version loaded before. Verify the Desktop Bridge setting under **Options > Security**, so that the agent reloads the project without your intervention.

**The agent modifies objects you did not mention.**
Name the objects explicitly. For example, "add display folders to the measures in the Sales table" instead of "apply the best practices".

## Conclusions

Install Node.js, install the ChatGPT desktop app from the Microsoft Store, add the **skills-for-fabric** marketplace, install the **powerbi-authoring** plugin, open a model in Power BI Desktop, connect with one prompt.

These are the rules we suggest applying:

- Install the product with the identifier `9PLM9XGG6VKS`, not ChatGPT Classic.
- Open the folder of the project as the workspace, so that the writes stay inside it.
- Work on a copy of the model, and keep a backup, because the plugin starts the MCP server with write operations enabled.
- Verify the connection with a read-only prompt before any change.
- Read the confirmation prompts, and accept the license terms in the chat on the first use.
- Do not write the connection port in a script.
- Open the folder of the project in the client, so that the model and the report are both visible to the agent.
- For the report layer, use PBIP with PBIR, and save in Power BI Desktop before the agent iterates.

## References

- [The Windows application](https://learn.chatgpt.com/docs/windows/windows-app): the installation and the requirements on Windows.
- [MCP servers](https://learn.chatgpt.com/docs/extend/mcp): the dialog of the application and the configuration file.
- [Plugins](https://learn.chatgpt.com/docs/plugins): the **Plugins** tab, and the skills and MCP servers that a plugin can include.
- [Developer commands](https://learn.chatgpt.com/docs/developer-commands): the `codex plugin` commands.
- [Configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference): every key accepted in `config.toml`.
- [Permissions](https://learn.chatgpt.com/docs/permissions): the three profiles and the workspace roots.
- [Skills](https://learn.chatgpt.com/docs/build-skills): the `SKILL.md` format and the folders where the skills are discovered.
- [Plans](https://learn.chatgpt.com/docs/pricing): the plans that include the agent and MCP.
- [ContosoDemo10k.zip](https://www.sqlbi.com/wp-content/uploads/ContosoDemo10k.zip): the sample model used in this article.
- [Download Node.js](https://nodejs.org/en/download): the LTS installer and the standalone archive, both providing `npm` and `npx`.
- [Schniz/fnm](https://github.com/Schniz/fnm): the Fast Node Manager, one of the options that does not require administrator rights.
- [Scoop](https://scoop.sh/): the package manager that installs in the user profile.
- [What are the Power BI MCP servers?](https://learn.microsoft.com/en-us/power-bi/developer/mcp/mcp-servers-overview): the comparison between the local and the remote server.
- [microsoft/powerbi-modeling-mcp](https://github.com/microsoft/powerbi-modeling-mcp): repository, configuration reference, and the complete list of tools.
- [Power BI report authoring skill](https://learn.microsoft.com/en-us/power-bi/developer/agentic/power-bi-report-skill-overview): what the skill does and its limits.
- [Install Skills for Fabric](https://learn.microsoft.com/en-us/fabric/fundamentals/skills-for-fabric-install): the marketplace and the installation commands for the plugins.
- [microsoft/skills-for-fabric](https://github.com/microsoft/skills-for-fabric): the repository that publishes the skills.
- [What is the Power BI Desktop Bridge?](https://learn.microsoft.com/en-us/power-bi/developer/agentic/power-bi-desktop-bridge-overview): the Security setting and the operations it provides.
- [Power BI Desktop projects (PBIP)](https://learn.microsoft.com/en-us/power-bi/developer/projects/projects-overview): how to save a project and the folder structure.
- [Power BI Desktop project report folder](https://learn.microsoft.com/en-us/power-bi/developer/projects/projects-report): the PBIR format and the conversion from PBIR-Legacy.

*The content of this article was verified in September 2026, with the `@microsoft/powerbi-modeling-mcp` package installed from npm with the `@latest` tag. The **Plugins** page, **Add a marketplace**, the installation of **powerbi-authoring**, and the **MCPs** tab with the **From plugins** list were verified in November 2026, with version 0.3.22 of the skills-for-fabric marketplace. Command names, preview settings, and plan boundaries change over time, so the linked documentation is the authority.*
