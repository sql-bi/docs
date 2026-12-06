---
layout:      page
title:       "Set up the Grok Build desktop app for agentic development with Power BI Desktop"
menu_title:  "Grok Build Desktop"
description: "How to configure the Grok Build desktop app, the Power BI Authoring MCP server, and the Power BI report authoring skill to modify a semantic model and a report with an AI agent."
published:   true
order:       /61
modified:    2026-12-06
---
*This article describes how to configure the Grok Build desktop app so that an AI agent can read and modify a Power BI semantic model open in Power BI Desktop, and the report of a Power BI project.*

The only requirement we assume is **Power BI Desktop**, already installed. Everything else is part of this setup.

Sample model used in all the steps: **[ContosoDemo10k.zip](https://www.sqlbi.com/wp-content/uploads/ContosoDemo10k.zip)**. Please, download it before you start.

At the end you have an agent in a desktop window that reads and writes the semantic model, and that also creates and validates report pages.

One clarification on the name. **Grok Build** is a family of products from SpaceXSI (formerly xAI). This article covers the **desktop app**, which was named Cursor until the end of November 2026. It opens in two views: the **Agents Window**, which this article uses, and the **editor**. Both views read the same configuration files. The **terminal client**, which you start with `grok`, has [its own article](grok-build.md). Other programs with a similar name, such as the graphical front ends for the `grok` command, are independent projects.

## Requirements

- **Power BI Desktop**, installed.
- **[Node.js](https://nodejs.org/en/download) 22 or later**. The Power BI Authoring MCP server is started with `npx`, which is part of Node.js. The desktop app does not need it for itself. A new machine does not have it, so step 1 installs it.
- **Windows 10 or later**, on an x64 or an ARM64 processor.
- A **Grok Build account**. You sign in the first time you open the app. The Free plan has limited usage, and the paid plans of The X Subscription add more. The documentation does not list MCP servers as a paid feature. Check the [plans page](https://docs.grok.com/build/agents-window/help/account-and-billing/pricing) before you start. <!-- VERIFY on VM: a Free account can run the whole sample session (MCP tool calls and the report skill) without hitting a usage limit. -->
- **[Git for Windows](https://git-scm.com/downloads/win)**. The repository of the skills is downloaded with `git`, and Windows does not include it. Step 11 installs it.
- **Acceptance of the [license terms](https://go.microsoft.com/fwlink/?LinkId=2381247) of the Power BI Authoring MCP server**, once. Version 1.0 and later require it. The registration snippet of this guide accepts them with the `--accepteula` argument.
- **Write permission** on any semantic model you modify. The MCP server follows the same rules as the Power BI external tools.

MCP stands for Model Context Protocol. The **Power BI Authoring MCP server** runs on your machine and connects to Power BI Desktop like an external tool. The Grok Build desktop app is the client that hosts the agent, and it starts the server as a local process.

> Back up your model before an agent writes to it. With the sample model, extract the archive again if something goes wrong.

**If your organization manages Grok Build centrally**, an administrator can restrict the MCP servers with an allowlist. On Windows, the app cannot start a command server that is subject to the network controls of the administrator, because the sandbox that these controls require is not available on Windows. In that case the configuration below is accepted and the server does not start. The MCP logs report that the server requires sandboxing.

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


## Step 2: install the Grok Build desktop app

There is no Microsoft Store version documented by SpaceXSI. The installation channels still carry the previous name of the app, Cursor.

<!-- options -->
Choose one of the two methods.

**Option 1: the download page.** Open [cursor.com/download](https://cursor.com/download). The page still shows the previous name. In the Windows column, download **Windows (x64) (User)**, or the ARM64 version on a processor of that type. Run the installer. The User installer does not require administrator rights. <!-- VERIFY on VM: the labels of the Windows downloads on cursor.com/download, and that the installer shows the Grok Build name. -->

**Option 2: WinGet.** In the **command prompt**:

```text
winget install --id Anysphere.Cursor --exact --scope user
```
<!-- /options -->

<!-- VERIFY on VM: the WinGet package Anysphere.Cursor installs the Grok Build desktop app. It is not in the documentation of SpaceXSI, which links only the download page. -->

The documentation of SpaceXSI describes only the download page. When the two channels offer different versions, the download page is the documented method.

If Cursor is already installed, the installer updates it in place. The settings and the folder `%USERPROFILE%\.cursor` stay as they are, and that folder can already contain other MCP servers. Step 5 does not change them.

## Step 3: open the sample model

1. Download **[ContosoDemo10k.zip](https://www.sqlbi.com/wp-content/uploads/ContosoDemo10k.zip)**.
2. **Extract the archive** in a local folder, for example `C:\Demo`. Please, do not open the file directly from the compressed folder.
3. Open **ContosoDemo10k.pbix** in Power BI Desktop and leave Power BI Desktop open.

The title bar shows **ContosoDemo10k**. You use that name in step 6.

<video src="videos/AIsetup-CopyContosoDemo.mp4" 
 autoplay loop muted width="500"></video>

## Step 4: open the app, sign in, and set the approvals

1. Start **Grok Build** from the Start menu.
2. Sign in when the app asks. The browser opens, you authenticate, and the control returns to the app.
3. Choose **File > Open Folder** and open `C:\Demo`.
4. Press `Ctrl+Shift+P` and run **Open Agents Window**. The workspace follows to the new view. To go back to the editor, run **Open IDE** from the same palette. <!-- VERIFY on VM: the command name Open Agents Window, and that C:\Demo is the workspace of the Agents Window after the switch. If it is not, write how to select the folder when you start a new agent (shortcut Ctrl+N). -->
5. Set the approval mode. Open **Settings > Agents > Approvals & Execution** and select **Allowlist**. Leave the MCP allowlist empty. <!-- VERIFY on VM: the exact path and label. One page of the documentation writes Settings > Agents > Execution and Approvals. Also write the mode that a new installation shows, and whether Allowlist is available on the Free plan. -->

The mode controls when the agent asks before it runs a tool. The app has three modes:

- **Auto-review**: the calls in the allowlist run at once, and a classifier reviews every other call. The classifier can approve a call without you reading it.
- **Allowlist**: only the calls in your allowlist run without a question. Every other call, MCP tools included, asks you first.
- **Run Everything**: every call runs without a question.

Keep **Allowlist** for this setup, so that every call to the MCP server is visible. The documentation says that these modes are guardrails and not a security boundary.

## Step 5: register the Power BI Authoring MCP server

There is no extension to install. The server is an npm package, and the app starts it on demand.

The app reads two files named `mcp.json`: `%USERPROFILE%\.cursor\mcp.json`, which applies to every folder, and `.cursor\mcp.json` in the folder of the project. The two are merged, and the project wins where both declare the same server name. The folder is still called `.cursor`, because the app kept the configuration model of its previous name.

**We use the file of the project.** The Power BI Authoring MCP server is useful where you work on a model, and declaring it for the user loads it in every other session you open. The alternative methods show the file of the user.

1. Create the folder, in the **command prompt**. If the folder exists, the command reports an error, and you can ignore it:

   ```text
   mkdir C:\Demo\.cursor
   ```

2. Open the file in Notepad, in the same window:

   ```text
   notepad C:\Demo\.cursor\mcp.json
   ```

   Notepad asks whether to create the file. Select **Yes**.

3. Write this content:

   ```json
   {
     "mcpServers": {
       "powerbi-modeling-mcp": {
         "type": "stdio",
         "command": "npx",
         "args": ["-y", "@microsoft/powerbi-modeling-mcp@latest", "--start", "--accepteula", "--readonly"]
       }
     }
   }
   ```

4. Save the file and close Notepad.
5. Close the Grok Build windows and start the app again. The documentation asks for a restart after you edit the file. Open `C:\Demo` and the Agents Window again, as in step 4.

<!-- VERIFY on VM: (a) the Agents Window loads C:\Demo\.cursor\mcp.json from the project folder; (b) the entry "type": "stdio" is accepted (the examples of the documentation omit it, its table lists it as required); (c) a bare npx starts on Windows without the cmd /c form; (d) whether the restart is needed or a change of the file is picked up without it. -->

{% include ai/mcp-eula-snippet-note.md %}

The `--readonly` argument blocks every write operation. We suggest it for the first session, so that a wrong prompt cannot modify anything. Step 8 replaces it.

Verify the registration. Select **Customize** in the sidebar, then **MCPs**. The list shows `powerbi-modeling-mcp`, with a toggle that is on. The toggle disables a server without removing it. When the server does not start, press `Ctrl+Shift+U` to open the Output panel, and select **MCP Logs**. <!-- VERIFY on VM: the sidebar entry Customize and its MCPs tab in the Agents Window, the state the list shows for a running server, and that the Output panel with MCP Logs (Ctrl+Shift+U) exists in the Agents Window and not only in the editor. -->

The documentation describes one-click installation from the marketplace, and the file `mcp.json` for a custom server. It does not describe a form that adds a custom server in **Customize**. <!-- VERIFY on VM: whether Customize > MCPs has an Add or New custom server button that opens mcp.json or a form. If it does, write its exact label as the alternative to the file. -->

## Step 6: connect to Power BI Desktop

Send this prompt:

```text
Connect to 'ContosoDemo10k' in Power BI Desktop
```

The answer reports the model name and an active connection. In **Allowlist** mode, the first call to the MCP server raises an approval prompt in the chat. Select the arrow next to the name of the tool to see its arguments. Read it: it is the only checkpoint before a change. <!-- VERIFY on VM: where the prompt box for a new agent is (New Agent, shortcut Ctrl+N), and the exact words and buttons of the approval prompt for an MCP tool (for example Run, Allow, Reject). Write them in this paragraph. -->

{% include ai/mcp-eula-connect-note.md %}

## Step 7: verify the connection

Send these two prompts to the agent, one after the other:

```text
List the tables and their row counts
Show me the relationships in the model
```

Both answers arrive in a few seconds. The chain works: Grok Build, MCP server, Power BI Desktop.

## Step 8: enable the write operations

The session started in read-only mode, so the next prompt would fail. Remove the restriction:

1. Open the file again, in the **command prompt**:

   ```text
   notepad C:\Demo\.cursor\mcp.json
   ```

2. Remove `, "--readonly"` from the `args` array, so that the line reads:

   ```json
   "args": ["-y", "@microsoft/powerbi-modeling-mcp@latest", "--start", "--accepteula"]
   ```

3. Save the file and close Notepad.
4. Close the Grok Build windows and start the app again. Open `C:\Demo` and the Agents Window, and connect again, as in step 6.

<!-- VERIFY on VM: that the restart is needed. Test whether the toggle in Customize > MCPs (off, then on) is enough to start the server with the new arguments. If it is, replace item 4 with the toggle. Also test that the write prompt below fails before the edit and works after it. -->

Then send this prompt:

```text
Create a measure that returns the Sales Amount of the previous year using the same format of the original measure.
```

The measure appears in Power BI Desktop without a refresh. Each write operation raises an approval prompt. The same approach applies to bulk operations, like format strings and display folders on hundreds of objects in a single request.

## Step 9: prepare Power BI Desktop for the report layer

The MCP server operates on the semantic model. The report layer requires a different tool, the **Power BI report authoring skill**, which works only on **PBIP** files in **PBIR** format. PBIP stands for Power BI Project, PBIR for Power BI enhanced report format. The skill cannot modify a `.pbix` file.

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
 

## Step 11: install the report authoring skill

**Git is required for this step.** The repository is downloaded with `git`, and Windows does not include it. Install it, then close the command prompt and open it again.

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

The skills call two command-line tools. Install them in the **command prompt**:

```text
npm install -g @microsoft/powerbi-report-authoring-cli@latest @microsoft/powerbi-desktop-bridge-cli@latest
```

The skill is part of the **powerbi-authoring** plugin of the [skills-for-fabric](https://github.com/microsoft/skills-for-fabric) repository, published by Microsoft. The plugin contains two skills: `semantic-model-authoring`, for the semantic model, and `powerbi-report-cli`, for the report. Since version 0.3.17 of the marketplace, `powerbi-report-cli` replaces the four separate report skills (planning, design, authoring, and management). It selects the correct mode from your request.

**The desktop app is not named in the compatibility list of Microsoft.** The app installs plugins from its own marketplace, and the documentation of SpaceXSI says that a repository needs a `.cursor-plugin/marketplace.json` file to be imported there. The repository of Microsoft has no such file: it publishes the formats of Claude Code and of GitHub Copilot. The skills use the open `SKILL.md` format, so the installation is manual.

Clone the repository, in the **command prompt**:

```text
git clone https://github.com/microsoft/skills-for-fabric.git C:\Demo\skills-for-fabric
```

Then copy the folders of the skills in the folder where the app discovers them, `%USERPROFILE%\.agents\skills` for every project, in the **command prompt**:

```text
xcopy /E /I "C:\Demo\skills-for-fabric\plugins\powerbi-authoring\skills" "%USERPROFILE%\.agents\skills"
```

The app also reads `%USERPROFILE%\.cursor\skills` and, in the folder of a project, `.agents\skills` and `.cursor\skills`. The folder `.agents\skills` is the only one that the terminal client of Grok Build reads too.

Please, verify the folder names in the repository before you copy, because the layout changes between versions. The repository also has a `skills` folder in its root, which contains all the skills of the collection. The two skills of the plugin are the ones in the folder of the plugin. Each skill is a folder with a `SKILL.md` file, and the name of the folder must match the `name` written in that file.

<video src="videos/AIsetup-skill-repo-clone.mp4" 
 autoplay loop muted width="500"></video>
 
Close the Grok Build windows and start the app again, because the app discovers the skills when it starts. Open `C:\Demo` and the Agents Window. Select **Customize** in the sidebar, then **Skills**: the list shows `semantic-model-authoring` and `powerbi-report-cli`. You can also type `/` in the chat and search for the name of a skill. <!-- VERIFY on VM: that both skills appear in Customize > Skills and in the / menu after the copy, and whether the restart is needed. Check also that the Skills list shows no error for the references folders. -->

This combination is not documented by Microsoft or by SpaceXSI, and it can stop working with any update of the repository. Treat it as a manual installation and verify the result on the sample before you use it on a model that matters.

Do not install the **powerbi-authoring** plugin from a marketplace in addition to this copy. The plugin declares its own copy of the MCP server, with the same name `powerbi-modeling-mcp`, without `--readonly` and without `--accepteula`, so the read-only registration of step 5 would not protect the model.


## Step 12: connect the agent to the project

Use the folder that contains the `.pbip` file, so that the agent sees both the model folder and the report folder. This is `C:\Demo` in this article, the folder that contains the file `.cursor\mcp.json` of step 5. When you open another folder, its `.cursor\mcp.json` does not follow: copy the file in the new folder, or declare the server in the file of the user. Then send this prompt:

```text
Open semantic model from PBIP folder 'C:\Demo\ContosoDemo10k.SemanticModel'
```

The MCP server manages the semantic model folder. The authoring skill reads and writes the report folder as files.

## Step 13: create a report page

A report page is not a single operation. The skill writes the JSON files of the report, runs `powerbi-report-author` to validate them, and calls the Power BI Desktop Bridge to reload the project and to capture a screenshot, and it repeats the sequence at every iteration. In **Allowlist** mode every terminal command asks for approval, so one page costs a dozen of them.

To remove the approval of these two commands, create the file `%USERPROFILE%\.cursor\permissions.json` with this content. The two entries are the names of the commands that the npm packages of step 11 install:

```json
{
  "terminalAllowlist": ["powerbi-report-author", "powerbi-desktop"]
}
```

Close the Grok Build windows and start the app again. Approve the other commands when the agent asks. Do not select **Run Everything**. It removes every approval at once, the approvals of the MCP tools included, and this step does not need that. The tools of the MCP server stay in **Allowlist** and keep asking. <!-- VERIFY on VM: that a file %USERPROFILE%\.cursor\permissions.json with terminalAllowlist is read by the Agents Window; that the entries are prefixes without a colon (the reference shows git and npm:install* as examples); that the commands then run without a prompt; and whether the Bridge command is powerbi-desktop. If the Settings page shows the allowlist as read-only, that confirms the file is active. Note that the file replaces the allowlist of the Settings page. -->

Then send this prompt:

```text
Create a report page with a line chart showing Sales Amount by Quarter, and a card showing the Sales Amount of the last year that has data.
```

Then ask the agent to validate the report, which checks the structure of the PBIR files, and open the `.pbip` file in Power BI Desktop. The skill runs this command, and you can run it yourself in the **command prompt**:

```text
powerbi-report-author validate "C:\Demo\ContosoDemo10k.Report"
```

**Save any manual change in Power BI Desktop before the agent iterates.** The agent reads the files on disk and does not see the unsaved state. Editing in both places at the same time loses one set of changes.

The examples in the documentation use cards, bar charts, clustered column charts, tables, KPI cards, and slicers, and the skill converts the legacy `card` and `matrix` visuals into the modern `cardVisual` and `pivotTable`. There is no published list of the supported visuals, so expect some trial and error. Q&A, Bing maps, and filled maps are announced for deprecation, and Microsoft recommends avoiding them.

## Configuration options

The command-line arguments of the MCP server go in the `args` array of the JSON entry.

| Option | Default | Description |
|---|---|---|
| `--start` | required | Starts the server. |
| `--accepteula` | | Accepts the license terms of the server. Version 1.0 and later require the acceptance before the first use. |
| `--readwrite` | enabled | Allows write operations, each one with a confirmation. |
| `--readonly` | | Blocks all the write operations. |
| `--compatibility` | `PowerBI` | Set it to `Full` for Analysis Services databases. |
| `--authmode` | `interactive` | Set it to `serviceprincipal` for unattended scenarios. |

For the service principal authentication, set `AZURE_CLIENT_ID` and `AZURE_TENANT_ID` in the `env` object of the entry, with either `AZURE_CLIENT_SECRET` or `AZURE_CLIENT_CERTIFICATE_PATH`. The `env` object accepts the syntax `${env:NAME}`, so the secret can stay in an environment variable of Windows, outside the file.

{% include ai/mcp-eula-config.md %}

On a model that matters, run the first session with **`--readonly`**, as in step 5.

## Alternative installation methods

**The file of the user.** Write the same content of step 5 in `%USERPROFILE%\.cursor\mcp.json`, instead of the file of the project. The server then loads in every folder you open. If the file already exists, add the entry `powerbi-modeling-mcp` inside the existing `mcpServers` object, and keep the other servers.

**Manual installation.** Download the VSIX package of the Visual Studio Code extension of the MCP server, rename it with the `.zip` extension, extract it, and configure the path of the executable. This avoids the download that `npx` performs at every start:

```json
{
  "mcpServers": {
    "powerbi-modeling-mcp": {
      "type": "stdio",
      "command": "C:\\MCPServers\\PowerBIModelingMCP\\extension\\server\\powerbi-modeling-mcp.exe",
      "args": ["--start", "--accepteula"]
    }
  }
}
```

**If `npx` does not start on Windows**, use the command interpreter as the launcher:

```json
{
  "mcpServers": {
    "powerbi-modeling-mcp": {
      "type": "stdio",
      "command": "cmd",
      "args": ["/c", "npx", "-y", "@microsoft/powerbi-modeling-mcp@latest", "--start", "--accepteula"]
    }
  }
}
```

The `npx` command is a `.cmd` script on Windows, and a process that starts it without a shell can fail to find it.

**The plugin marketplace.** The app has a marketplace for plugins, in **Customize**. The documentation describes the import of a GitHub repository there, and it requires a `.cursor-plugin/marketplace.json` file. The repository `microsoft/skills-for-fabric` does not have it, so we do not use this path. The terminal client of Grok Build reads marketplaces in the format of Claude Code, and [its article](grok-build.md) uses that. <!-- VERIFY on VM (optional): in Customize, open the Plugins tab and look for an option to import a GitHub repository (the documentation calls it From GitHub Repository). Try microsoft/skills-for-fabric and write whether the app accepts it and lists powerbi-authoring. If it does, installing it brings a second copy of the MCP server (see Troubleshooting). -->

{% include ai/mcp-eula-snippet-note.md %}

## Limitations

- The MCP server operates on the **semantic model**, not on the report.
- The report authoring skill operates on **PBIP projects in PBIR format**, not on a `.pbix` file.
- Neither of them can do anything your permissions do not allow, because they operate with your identity.
- Model metadata does not stay local: table names, column names, measure definitions, and query results are sent to the language model of the service you signed in to.
- The local MCP server is **generally available**. The report authoring skill and the Power BI Desktop Bridge are newer, and their behavior and tools can still change.
- The agent proposes and executes. The review is your responsibility.
- The approval modes are guardrails, not a security boundary. The documentation of SpaceXSI says that the allowlist is best-effort.
- The MCP server runs on your machine. The Cloud Agents of Grok Build run on servers of SpaceXSI and do not read `%USERPROFILE%\.cursor\mcp.json`, so they cannot reach Power BI Desktop. Use a local agent.
- The report authoring skill has no marketplace installation for this app. The manual path of step 11 is not covered by the documentation of Microsoft or of SpaceXSI.
- The app is a recent renaming of an existing product. The names of the menus, the download page, and the WinGet package still carry the previous name in several places, and they can change.

## Troubleshooting

{% include ai/mcp-eula-troubleshooting.md %}

**The MCP server does not appear in the list of tools.**
Open **Customize > MCPs**, verify that the toggle of `powerbi-modeling-mcp` is on, and read **MCP Logs** in the Output panel (`Ctrl+Shift+U`). Verify that the folder open in the app is the one that contains `.cursor\mcp.json`, and that the file has the name `mcp.json`, not `mcp.json.txt`. Restart the app after every edit of the file.

**The server does not start and the message contains `spawn npx ENOENT`.**
Use the `cmd` form of the alternative installation methods, or the absolute path of the executable.

**The server starts and the logs say that it requires sandboxing.**
An administrator enabled the network controls of the MCP servers. The sandbox is not available on Windows, so the server does not start. Ask the administrator to add an entry for the command with the network mode **No sandbox**.

**Two definitions of the same server are active.**
The file of the user and the file of the project use the same name, and the project wins. The terminal client of Grok Build also reads `.cursor\mcp.json`, and the same name in its own `config.toml` wins over it. Keep one definition of `powerbi-modeling-mcp`, and remove the other from **Customize > MCPs** or from the file.

**The agent runs the write operation and nobody asked.**
The approval mode is **Auto-review** or **Run Everything**. Select **Allowlist** in **Settings > Agents > Approvals & Execution**, and remove the Power BI tools from the MCP allowlist.

**A skill does not appear.**
The name of the folder must match the `name` written in the `SKILL.md` file, in lowercase, with digits and hyphens only. Verify that the folder is `%USERPROFILE%\.agents\skills\powerbi-report-cli`, not a folder inside another folder. Restart the app after the copy.

**The `npm` or the `npx` command is not found.**
Node.js is not installed, or the terminal was opened before the installation. Close the terminal, open it again, and run `node --version`. See step 1. If the app was already open, restart it, so that it reads the updated path.

**The `git` command is not found.**
Git is not installed, or the command prompt was opened before the installation. Install Git for Windows as in step 11, then close the command prompt and open it again.

**The server starts and provides no tools.**
Verify that Node.js is installed and that `npx` runs. The first start downloads the package, so it takes longer than the following ones. Run `npx -y @microsoft/powerbi-modeling-mcp@latest --help` once in the **command prompt**, so that the package is already in the cache.

**Cannot connect to Power BI Desktop.**
The file must be open, and the name in the prompt must match the title bar: `ContosoDemo10k`, not `ContosoDemo10k.pbix`. After a restart of Power BI Desktop the port changes. Connect again.

**The write operations are rejected.**
You need write permission on the model, and the server must not run with `--readonly`. See step 8.

**The agent reports that a command is not available when it validates the report.**
Install the two command-line tools of step 11, `@microsoft/powerbi-report-authoring-cli` and `@microsoft/powerbi-desktop-bridge-cli`, then restart the app, so that it reads the updated path.

**The report authoring skill does not modify the report.**
It requires PBIP in PBIR format. Make a change in Power BI Desktop and save the project again. Power BI converts a project in the older PBIR-Legacy format to PBIR when you save it. Versions of Power BI Desktop released before September 2026 still require the **Power BI Project (.pbip) save option** and **Store reports using enhanced metadata format (PBIR)** preview features. Update Power BI Desktop, or enable these two preview features.

**The report changes do not appear in Power BI Desktop.**
Reload the project. Power BI Desktop shows the version loaded before. Verify the Desktop Bridge setting under **Options > Security**, so that the agent reloads the project without your intervention.

**The agent modifies objects you did not mention.**
Name the objects explicitly. For example, "add display folders to the measures in the Sales table" instead of "apply the best practices".

## Conclusions

Install Node.js, install the Grok Build desktop app, declare the **Power BI Authoring MCP server** in `mcp.json`, open a model in Power BI Desktop, connect with one prompt.

These are the rules we suggest applying:

- Use the **Allowlist** mode and keep the MCP allowlist empty, so that every call of a tool is visible.
- Read **MCP Logs** in the Output panel when a server does not connect.
- Declare the server in the file of the project, so that it does not load in every other session you open.
- Restart the app after you edit `mcp.json` or copy a skill.
- Register the server by its package name, instead of asking the agent to find it.
- Verify the connection with a read-only prompt before any change.
- Keep a backup of the model, or work on a PBIP project under source control.
- Read the approval prompts.
- Use `--readonly` for the first session on a model that matters.
- Do not write the connection port in a script.
- Open the folder of the project in the app, so that the model and the report are both visible to the agent.
- For the report layer, use PBIP with PBIR, and save in Power BI Desktop before the agent iterates.

## References

- [Download and install Grok Build](https://docs.grok.com/build/agents-window/help/getting-started/install): the desktop app and the terminal client, and the sign-in.
- [Agents Window](https://docs.grok.com/build/agents-window/agent/agents-window): how to open the Agents Window and how to return to the editor.
- [Model context protocol (MCP)](https://docs.grok.com/build/agents-window/mcp): the file `mcp.json`, its locations, the schema, and the approval of a tool.
- [MCP integrations](https://docs.grok.com/build/agents-window/help/customization/mcp): the **Customize** page, the manual installation, and the troubleshooting.
- [Run modes](https://docs.grok.com/build/agents-window/agent/security/run-modes): Auto-review, Allowlist, and Run Everything.
- [permissions.json reference](https://docs.grok.com/build/agents-window/reference/permissions): the allowlists of terminal commands and of MCP tools.
- [Agent skills](https://docs.grok.com/build/agents-window/skills): the `SKILL.md` format and the folders of the skills.
- [Plugins](https://docs.grok.com/build/agents-window/plugins): the marketplace and the installation of plugins.
- [Customize Grok Build](https://docs.grok.com/build/agents-window/customize-cursor): the files that each surface reads from your home folder.
- [Pricing and plans](https://docs.grok.com/build/agents-window/help/account-and-billing/pricing): the Free plan and the paid plans.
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

*The content of this article was verified in December 2026 against the documentation of SpaceXSI, with the `@microsoft/powerbi-modeling-mcp` package installed from npm with the `@latest` tag. Command names, menu labels, preview settings, and plan boundaries change over time, so the linked documentation is the authority.*
