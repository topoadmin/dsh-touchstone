# Touchstone

Gold stands the test.

Touchstone is a testing plugin for DeepSeek Harness (dsh). Manage business-line test steps, run tests, review self-healing suggestions, and sync with Git changes in dsh. Data lives in the workspace under `.dsh-touchstone/` and travels with the project through Git — no server, account, or external service to deploy. Models, agent sessions, tool execution, and the chat UI are all provided by dsh.

## Main panel

![Business-line overview](assets/mvp/overview.png)

Open the Touchstone panel in the sidebar to see business lines, the active version, pending versions, latest run results, and Git sync state.

![Step editor](assets/mvp/detail-edit.png)

Author steps in business language: title, goal, instructions, acceptance criteria, menu/entry/button, and stage. Steps run either through a dsh session (`session`) or a dsh terminal script (`terminal`).

## Versions and activation

Every change — from chat, self-healing, Git analysis, or manual editing — creates a pending version. Runs use the active version by default; a human must confirm before a new version is activated. History is immutable and can be rolled back.

![Pending versions](assets/mvp/proposals.png)

## Runs and self-healing

When a step fails, a dsh session diagnoses the cause (outdated step, product bug, or environment issue). A pending version is created only for outdated steps, acceptance criteria are never weakened, and nothing is activated automatically.

![Run detail and self-healing suggestion](assets/mvp/run-heal-modal.png)

Runs support live progress, cancellation, evidence files, and HTML/Markdown reports. A workspace runs one business line at a time.

## In chat

The plugin provides 13 `touchstone_*` tools, a built-in editing-rules skill, and the `/touchstone-status`, `/touchstone-activate`, and `/touchstone-sync` commands. Tool calls render as custom cards in chat.

![Custom tool card in dsh chat](assets/mvp/chat-tool-card.png)

## Installation and compatibility

- Requires dsh `>=0.4.0-rc.1 <0.5.0`.
- Works in any dsh workspace after installation; no tokens, accounts, or external services required beyond a configured dsh model.
- On Windows, `ctx.shell` may be denied by an unavailable ACL backend under the default `workspace-write` sandbox; use a supported sandbox configuration or `DSH_PERMISSION_MODE=danger-full-access`.
- The `git` command is used for sync points and impact analysis. Web session tests rely on the user's available browser/computer-use capability.

## Data and privacy

Business lines, version snapshots, run records, sync points, evidence files, and reports are stored in `.dsh-touchstone/` inside the current workspace and are never uploaded to an external server. The plugin itself contains no telemetry or analytics; apart from commands defined in your steps and local Git operations, it does not contact external services. Analysis and self-healing use the model configured in dsh.
