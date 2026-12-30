---
layout:      page
title:       "Set up Muse Code for agentic development with Power BI Desktop"
menu_title:  "Muse Code"
description: "How to configure Muse Code, the Power BI Authoring MCP server, and the Power BI report authoring skill to modify a semantic model and a report with an AI agent."
published:   true
order:       /90
modified:    2026-12-30
---
*This article describes how to configure Muse Code so that an AI agent can read and modify a Power BI semantic model open in Power BI Desktop, and the report of a Power BI project.*

The only requirement we assume is **Power BI Desktop**, already installed. Everything else is part of this setup.

Sample model used in all the steps: **[ContosoDemo10k.zip](https://www.sqlbi.com/wp-content/uploads/ContosoDemo10k.zip)**. Please, download it before you start.

At the end you have an agent in the terminal that reads and writes the semantic model, and that also creates and validates report pages.

One clarification on the name. **Muse** is also the personal agent of Meta, available on iOS, Android, and muse.ai. That agent works in a virtual machine in the cloud, so it cannot start a local MCP server or reach Power BI Desktop on your computer. This article is about **Muse Code**, the command-line client of Meta, the one you start with `muse` in the command prompt.

## Requirements

- **Power BI Desktop**, installed.
- **[Node.js](https://nodejs.org/en/download) 22 or later**. The Power BI Authoring MCP server is started with `npx`, which is part of Node.js. Muse Code itself does not need it. A new machine does not have it, so step 1 installs it.
- A **Meta account with a Muse Code subscription**, or a **Meta Model API key** with pay-as-you-go billing. There is no free plan. The subscriptions start with **Everyday Usage**, at $5 per month. Check the [Muse Code page](https://developer.meta.com/ai/products/muse-code/) before you start.
- Access from a country where Meta enables the service. The [Geographic Use Policy](https://dev.meta.ai/legal/geographic-use-policy) lists the restricted territories. The countries of the European Union are not in that list. The benefits of a subscription can change by region.
- **[Git for Windows](https://git-scm.com/downloads/win)**. The repository of the skills is downloaded with `git`, and Windows does not include it. Step 11 installs it.
- **Acceptance of the [license terms](https://go.microsoft.com/fwlink/?LinkId=2381247) of the Power BI Authoring MCP server**, once. Version 1.0 and later require it. The registration snippet of this guide accepts them with the `--accepteula` argument.
- **Write permission** on any semantic model you modify. The MCP server follows the same rules as the Power BI external tools.

MCP stands for Model Context Protocol. The **Power BI Authoring MCP server** runs on your machine and connects to Power BI Desktop like an external tool. Muse Code is the client that hosts the agent, and it starts the server as a local process.

> Back up your model before an agent writes to it. With the sample model, extract the archive again if something goes wrong.

**Muse Code subscriptions start in Contributor mode.** In this mode, Meta can use your prompts, files, and the model responses to train its models. With this setup, that content includes the metadata and the query results of your semantic model. Step 5 shows how to turn it off.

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


## Step 2: install Muse Code

There is one installation method on Windows: the installer of Meta. There is no WinGet package, no npm package of the client, and no Microsoft Store version.

Run this command in **PowerShell**:

```text
irm https://dev.meta.ai/install.ps1 | iex
```

The installer does not require administrator rights. It copies the client in `%LOCALAPPDATA%\Programs\muse`, and adds that folder to the `PATH` of your account.

Close the PowerShell window. Open a new **command prompt**, and verify the installation:

```text
muse --version
```

Muse Code runs natively on Windows. The Windows Subsystem for Linux is not required. On Windows, the commands that the agent runs use the PowerShell syntax.

## Step 3: open the sample model

1. Download **[ContosoDemo10k.zip](https://www.sqlbi.com/wp-content/uploads/ContosoDemo10k.zip)**.
2. **Extract the archive** in a local folder, for example `C:\Demo`. Please, do not open the file directly from the compressed folder.
3. Open **ContosoDemo10k.pbix** in Power BI Desktop and leave Power BI Desktop open.

The title bar shows **ContosoDemo10k**. You use that name in step 6.

<video src="videos/AIsetup-CopyContosoDemo.mp4" 
 autoplay loop muted width="500"></video>

## Step 4: register the Power BI Authoring MCP server

There is no extension to install. The server is an npm package, and Muse Code starts it on demand.

Run this command in the **command prompt**:

```text
muse mcp add powerbi-modeling-mcp -- npx -y @microsoft/powerbi-modeling-mcp@latest --start --accepteula --readonly
```

{% include ai/mcp-eula-snippet-note.md %}

The `--readonly` argument blocks every write operation. We suggest it for the first session, so that a wrong prompt cannot modify anything. Step 8 replaces it.

The command writes the entry in the user settings, `%USERPROFILE%\.config\muse\settings.json`. You can edit that file directly instead of running the command:

```json
{
  "mcpServers": {
    "powerbi-modeling-mcp": {
      "type": "stdio",
      "command": "npx",
      "args": [
        "-y",
        "@microsoft/powerbi-modeling-mcp@latest",
        "--start",
        "--accepteula",
        "--readonly"
      ]
    }
  },
  "schema_version": 1
}
```

Keep the `"schema_version": 1` line. Without it, Muse Code does not start and reports `malformed settings file`.

Verify the registration, in the **command prompt**:

```text
muse mcp list
```

The line of `powerbi-modeling-mcp` shows `source=user`, `transport=stdio`, and `enabled=true`.

## Step 5: start the agent and sign in

1. Open a **command prompt** in the folder that contains the sample, for example `C:\Demo`.
2. Start the client:

   ```text
   muse --approval-judge off
   ```

3. At the first start, Muse Code sets up its sandbox for Windows. It explains the two local Windows accounts that it creates, and asks for a confirmation. Answer **Yes**. If you answer **No**, the client exits. Windows can also show a User Account Control prompt.
4. Answer the **trust prompt** for the folder. When you trust a folder, Muse Code loads its skills, rules, and hooks.
5. Sign in. Choose the browser sign-in. A browser window opens, you approve the session, and the control returns to the terminal. The `/login` command shows the sign-in options again.

New sessions use the **Auto-review** permission profile by default. In this profile, an automatic reviewer decides some approval requests instead of you. The `--approval-judge off` argument sends every approval request to you. Use it every time you start the client in this guide.

To turn off Contributor mode:

1. Enter `/settings`.
2. Under **Model**, select the **Contributor mode** row.
3. Press Enter. The text of the row shows the new state.

The setting applies from the next request, and only on this computer.

## Step 6: connect to Power BI Desktop

Send this prompt:

```text
Connect to 'ContosoDemo10k' in Power BI Desktop
```

The answer reports the model name and an active connection. If the call raises an approval prompt, read it. The approval prompts are the only checkpoint before a change.

{% include ai/mcp-eula-connect-note.md %}

## Step 7: verify the connection

Send these two prompts to the agent, one after the other:

```text
List the tables and their row counts
Show me the relationships in the model
```

Both answers arrive in a few seconds. The chain works: Muse Code, MCP server, Power BI Desktop.

The `/mcp` command shows the connected MCP servers and their tools.

## Step 8: enable the write operations

The session started in read-only mode, so the next prompt would fail. Remove the restriction:

1. Exit the client.
2. Remove the read-only registration, in the **command prompt**:

   ```text
   muse mcp remove powerbi-modeling-mcp
   ```

3. Register the server again without `--readonly`:

   ```text
   muse mcp add powerbi-modeling-mcp -- npx -y @microsoft/powerbi-modeling-mcp@latest --start --accepteula
   ```

   Keep the `--accepteula` argument. It accepts the license terms, as in the first registration.

4. Start the client again, in the folder of the sample:

   ```text
   muse --approval-judge off
   ```

5. Connect again, as in step 6.

Then send this prompt:

```text
Create a measure that returns the Sales Amount of the previous year using the same format of the original measure.
```

The measure appears in Power BI Desktop without a refresh. Each write operation raises an approval prompt. Read it before you allow it. The same approach applies to bulk operations, like format strings and display folders on hundreds of objects in a single request.

Muse Code controls the actions of the agent with two layers. The **approval** stops a risky action for your decision. The **sandbox** limits the files and the network that the shell commands can reach. The MCP servers run outside the sandbox, so the approval is the only control on the calls to the Power BI Authoring MCP server.

The `--approval-mode` argument accepts three values: `on-request`, the default, `untrusted`, and `never`. Keep the default. The `untrusted` value only adds checks on the shell commands. Do not use `never`, `--disable-approval`, or `--yolo`, because the writes then run without a prompt.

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

**Git is required for this step.** The repository of the skills is downloaded with `git`, and Windows does not include it.

Open a command prompt and run `git --version`. If the command shows a version number, Git is installed. Go to the next part.

<!-- options -->
If Git is not installed, choose one of the two methods.

**Option 1: the installer.** Download it from [git-scm.com/downloads/win](https://git-scm.com/downloads/win) and run it.

**Option 2: WinGet.** In the **command prompt**:

```text
winget install --id Git.Git --source winget
```

<video src="videos/AIsetup-skill-tools-install.mp4" 
 autoplay loop muted width="500"></video>
 
<!-- /options -->

If you installed Git in this step, close the command prompt and open it again, so that Git is on the `PATH`. Run `git --version` to verify.

The skills call two command-line tools. Install them in the **command prompt**:

```text
npm install -g @microsoft/powerbi-report-authoring-cli@latest @microsoft/powerbi-desktop-bridge-cli@latest
```

The skill is part of the **powerbi-authoring** plugin of the [skills-for-fabric](https://github.com/microsoft/skills-for-fabric) repository, published by Microsoft. The plugin contains two skills: `semantic-model-authoring`, for the semantic model, and `powerbi-report-cli`, for the report. Since version 0.3.17 of the marketplace, `powerbi-report-cli` replaces the four separate report skills (planning, design, authoring, and management). It selects the correct mode from your request.

Muse Code has its own plugin commands, but they do not install this plugin. In December 2026, with Muse Code 1.5.5, the `muse plugins install powerbi-authoring@fabric-collection` command fails with the message `plugin declares a retained unsupported MCP boundary`. Copy the skills instead.

Clone the repository next to the sample, in the **command prompt**:

```text
git clone https://github.com/microsoft/skills-for-fabric.git C:\Demo\skills-for-fabric
```

Muse Code loads the skills it finds in `%USERPROFILE%\.agents\skills`, in the same `SKILL.md` format used by the repository. Copy the skills of the plugin there, in the **command prompt**:

```text
xcopy /E /I "C:\Demo\skills-for-fabric\plugins\powerbi-authoring\skills" "%USERPROFILE%\.agents\skills"
```

Please, verify the folder names in the repository before you copy, because the layout changes between versions. The repository also has a `skills` folder in its root, which contains all the skills of the collection. The two skills of the plugin are the ones in the folder of the plugin.

Verify the result, in the **command prompt**:

```text
muse skills list --source user
```

The list includes `powerbi-report-cli` and `semantic-model-authoring`.

Muse Code also loads the user skills of Claude Code, in `%USERPROFILE%\.claude\skills`, and of Codex, in `%USERPROFILE%\.codex\skills`. If you already copied the two skills there for another client, Muse Code finds them, and you can skip the copy.

<video src="videos/AIsetup-skill-repo-clone.mp4" 
 autoplay loop muted width="500"></video>

The copy into `.agents\skills` is documented by Meta for the skills, but not by Microsoft for this plugin. It can stop working with any update of the repository. Treat it as a manual installation and verify the result on the sample before you use it on a model that matters.

## Step 12: connect the agent to the project

Start the client in the **command prompt**, in the folder that contains the `.pbip` file, so that the agent sees both the model folder and the report folder:

```text
cd /d C:\Demo
muse --approval-judge off
```

Then send this prompt:

```text
Open semantic model from PBIP folder 'C:\Demo\ContosoDemo10k.SemanticModel'
```

The MCP server manages the semantic model folder. The authoring skill reads and writes the report folder as files.

## Step 13: create a report page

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

The command-line arguments of the MCP server go after `--` in the `muse mcp add` command, or in the `args` array of the JSON entry.

| Option | Default | Description |
|---|---|---|
| `--start` | required | Starts the server. |
| `--accepteula` | | Accepts the license terms of the server. Version 1.0 and later require the acceptance before the first use. |
| `--readwrite` | enabled | Allows write operations, each one with a confirmation. |
| `--readonly` | | Blocks all the write operations. |
| `--compatibility` | `PowerBI` | Set it to `Full` for Analysis Services databases. |
| `--authmode` | `interactive` | Set it to `serviceprincipal` for unattended scenarios. |

For the service principal authentication, set `AZURE_CLIENT_ID` and `AZURE_TENANT_ID` in the environment of the server, with either `AZURE_CLIENT_SECRET` or `AZURE_CLIENT_CERTIFICATE_PATH`. The `-e KEY=VALUE` argument of `muse mcp add` sets a variable, and the `--env-var NAME` argument forwards a variable of your environment. Prefer `--env-var` for a secret, so that its value is not written in the settings file.

{% include ai/mcp-eula-config.md %}

On a model that matters, run the first session with **`--readonly`**, as in step 4.

Muse Code can also send content to Meta outside the model requests: web search, telemetry, and feedback reports. Each one has a setting in `settings.json`. The [configuration page](https://dev.meta.ai/docs/muse-code/configuration) lists them.

## Alternative installation methods

**Manual installation.** Download the VSIX package of the Visual Studio Code extension of the MCP server, rename it with the `.zip` extension, extract it, and configure the path of the executable. This avoids the download that `npx` performs at every start. Replace the entry in `settings.json` with this one:

```json
"powerbi-modeling-mcp": {
  "type": "stdio",
  "command": "C:\\MCPServers\\PowerBIModelingMCP\\extension\\server\\powerbi-modeling-mcp.exe",
  "args": ["--start", "--accepteula"]
}
```

**If `npx` does not start on Windows**, use the command interpreter as the launcher. Replace the entry in `settings.json` with this one:

```json
"powerbi-modeling-mcp": {
  "type": "stdio",
  "command": "cmd",
  "args": ["/c", "npx", "-y", "@microsoft/powerbi-modeling-mcp@latest", "--start", "--accepteula"]
}
```

The `npx` command is a `.cmd` script on Windows, and a process that starts it without a shell can fail to find it.

{% include ai/mcp-eula-snippet-note.md %}

## Limitations

- The MCP server operates on the **semantic model**, not on the report.
- The report authoring skill operates on **PBIP projects in PBIR format**, not on a `.pbix` file.
- Neither of them can do anything your permissions do not allow, because they operate with your identity.
- Model metadata does not stay local: table names, column names, measure definitions, and query results are sent to the language model of Meta. In Contributor mode, Meta can also use them to train its models. See step 5.
- The local MCP server is **generally available**. The report authoring skill and the Power BI Desktop Bridge are newer, and their behavior and tools can still change.
- The plugin commands of Muse Code do not install the **powerbi-authoring** plugin. The skills require the manual copy of step 11.
- The MCP servers run outside the sandbox of Muse Code. The approval prompts are the only control on their calls.
- The agent proposes and executes. The review is your responsibility.

## Troubleshooting

{% include ai/mcp-eula-troubleshooting.md %}

**The `muse` command is not found.**
Close and open the terminal again, so that it reads the updated path. The installer adds `%LOCALAPPDATA%\Programs\muse` to the `PATH` of your account.

**Muse Code does not start and reports `malformed settings file`.**
The file `settings.json` does not contain `"schema_version": 1`. Add that line, as in the example of step 4.

**The setup of the sandbox fails at the first start.**
Run `muse sandbox windows check` in the **command prompt**. Then run `muse sandbox windows setup`. The message names the step that failed, for example a sign-in that the policy of the machine refuses.

**The MCP server does not appear in the list of tools.**
Run `muse mcp list` in the terminal. Verify that the entry exists and shows `enabled=true`. Then enter `/mcp` in the session, and verify that the server is connected.

**The server does not start and the error mentions `npx`.**
Use the `cmd` form of the alternative installation methods, or the absolute path of the executable.

**The `npm` or the `npx` command is not found.**
Node.js is not installed, or the terminal was opened before the installation. Close the terminal, open it again, and run `node --version`. See step 1.

**The server starts and provides no tools.**
Verify that Node.js is installed and that `npx` runs. The first start downloads the package, so it takes longer than the following ones. Run `npx -y @microsoft/powerbi-modeling-mcp@latest --help` once in the **command prompt**, so that the package is already in the cache.

**A write runs without an approval prompt.**
Start the client with `muse --approval-judge off`. Without it, the automatic reviewer of the Auto-review profile can approve the request for you.

**The `muse plugins install` command fails with `plugin declares a retained unsupported MCP boundary`.**
Muse Code does not install the **powerbi-authoring** plugin. Copy the skills as in step 11.

**The skills do not appear in `muse skills list`.**
Verify that `%USERPROFILE%\.agents\skills` contains the folders `powerbi-report-cli` and `semantic-model-authoring`, each one with a `SKILL.md` file. Then start a new session.

**Cannot connect to Power BI Desktop.**
The file must be open, and the name in the prompt must match the title bar: `ContosoDemo10k`, not `ContosoDemo10k.pbix`. After a restart of Power BI Desktop the port changes. Connect again.

**The write operations are rejected.**
You need write permission on the model, and the server must not run with `--readonly`. See step 8.

**The agent reports that a command is not available when it validates the report.**
Install the two command-line tools of step 11, `@microsoft/powerbi-report-authoring-cli` and `@microsoft/powerbi-desktop-bridge-cli`, then restart the client.

**The report authoring skill does not modify the report.**
It requires PBIP in PBIR format. Make a change in Power BI Desktop and save the project again. Power BI converts a project in the older PBIR-Legacy format to PBIR when you save it. Versions of Power BI Desktop released before September 2026 still require the **Power BI Project (.pbip) save option** and **Store reports using enhanced metadata format (PBIR)** preview features. Update Power BI Desktop, or enable these two preview features.

**The report changes do not appear in Power BI Desktop.**
Reload the project. Power BI Desktop shows the version loaded before. Verify the Desktop Bridge setting under **Options > Security**, so that the agent reloads the project without your intervention.

**The agent modifies objects you did not mention.**
Name the objects explicitly. For example, "add display folders to the measures in the Sales table" instead of "apply the best practices".

## Conclusions

Install Node.js, install Muse Code, register the **Power BI Authoring MCP server** with one command, open a model in Power BI Desktop, connect with one prompt.

These are the rules we suggest applying:

- Start the client with `--approval-judge off`, so that you approve each write yourself.
- Turn off Contributor mode if your models contain data that must not train a model.
- Register the server by its package name, instead of asking the agent to find it.
- Verify the connection with a read-only prompt before any change.
- Keep a backup of the model, or work on a PBIP project under source control.
- Read the approval prompts.
- Use `--readonly` for the first session on a model that matters.
- Do not write the connection port in a script.
- Start the client in the folder of the project, so that the model and the report are both visible to the agent.
- For the report layer, use PBIP with PBIR, and save in Power BI Desktop before the agent iterates.

## References

- [Muse Code](https://dev.meta.ai/docs/muse-code): the installation, the first run, and the differences on Windows.
- [Muse Code subscriptions](https://dev.meta.ai/docs/muse-code/subscriptions): the plans, the usage allowance, and Contributor mode.
- [Authentication and billing](https://dev.meta.ai/docs/muse-code/auth): the browser sign-in, the API keys, and the pay-as-you-go billing.
- [Configuration and context](https://dev.meta.ai/docs/muse-code/configuration): the settings file, and the settings that control what Muse Code sends to Meta.
- [Permissions and safety](https://dev.meta.ai/docs/muse-code/permissions): the permission profiles, the approval modes, the approval judge, and the sandbox.
- [Extending and automating](https://dev.meta.ai/docs/muse-code/extending): the MCP servers, the skills, and the folders where the skills are discovered.
- [Geographic Use Policy](https://dev.meta.ai/legal/geographic-use-policy): the territories where the service is not available.
- [Changelog](https://dev.meta.ai/docs/muse-code/changelog): the changes in each version of Muse Code.
- [ContosoDemo10k.zip](https://www.sqlbi.com/wp-content/uploads/ContosoDemo10k.zip): the sample model used in this article.
- [Download Node.js](https://nodejs.org/en/download): the LTS installer and the standalone archive, both providing `npm` and `npx`.
- [Schniz/fnm](https://github.com/Schniz/fnm): the Fast Node Manager, one of the options that does not require administrator rights.
- [Scoop](https://scoop.sh/): the package manager that installs in the user profile.
- [What are the Power BI MCP servers?](https://learn.microsoft.com/en-us/power-bi/developer/mcp/mcp-servers-overview): the comparison between the local and the remote server.
- [microsoft/powerbi-modeling-mcp](https://github.com/microsoft/powerbi-modeling-mcp): repository, configuration reference, and the complete list of tools.
- [Power BI report authoring skill](https://learn.microsoft.com/en-us/power-bi/developer/agentic/power-bi-report-skill-overview): what the skill does and its limits.
- [microsoft/skills-for-fabric](https://github.com/microsoft/skills-for-fabric): the repository that publishes the skills.
- [What is the Power BI Desktop Bridge?](https://learn.microsoft.com/en-us/power-bi/developer/agentic/power-bi-desktop-bridge-overview): the Security setting and the operations it provides.
- [Power BI Desktop projects (PBIP)](https://learn.microsoft.com/en-us/power-bi/developer/projects/projects-overview): how to save a project and the folder structure.
- [Power BI Desktop project report folder](https://learn.microsoft.com/en-us/power-bi/developer/projects/projects-report): the PBIR format and the conversion from PBIR-Legacy.

*The content of this article was verified in December 2026, with Muse Code 1.5.5 and version 0.3.27 of the skills-for-fabric repository. The `muse mcp`, `muse plugins`, and `muse skills` commands were verified on Linux. Command names, preview settings, and plan boundaries change over time, so the linked documentation is the authority.*
