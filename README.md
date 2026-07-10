# Applying Governance and Security in Claude Code

A small demo app used to explore Claude Code governance features: permission
allow/deny/ask rules and PreToolUse hooks.

## Project layout

- `src/` — sample TypeScript source (`auth.ts`, `utils.ts`) with Vitest tests
- `infra/` — placeholder Terraform config
- `.claude/settings.json` — permission rules and the `PreToolUse` hook wiring
- `.claude/hooks/escalate-main-commits.sh` — hook that requires approval for
  commits made directly on `main`/`master`

## Setup

1. Run `npm install` to pull the dev dependencies (vitest, typescript).
2. Run `npm test`. All tests should pass.
3. Confirm your Playwright MCP server is connected and running.

    > **Note**: To install the Playwright MCP Server, refer to the [documentation](https://playwright.dev/docs/getting-started-mcp).


## Introducing Claude security

- [Permission Rules](https://code.claude.com/docs/en/permissions)

## Permissions deep dive

- [Permission Rule Syntax](https://code.claude.com/docs/en/permissions#permission-rule-syntax)
- [Tools Reference](https://code.claude.com/docs/en/tools-reference)
- [Skills](https://code.claude.com/docs/en/skills)
- [Settings](https://code.claude.com/docs/en/settings)
- [Read and Edit Permissions](https://code.claude.com/docs/en/permissions#read-and-edit)
- [Bash Permissions](https://code.claude.com/docs/en/permissions#bash)
- [Agent and Subagent Permissions](https://code.claude.com/docs/en/permissions#agent-subagents)
- [Available Tools](https://playwright.dev/mcp/introduction#available-tools)
- [Permission Modes](https://code.claude.com/docs/en/permissions#permission-modes)

## Security best practices

- [Security Best Practices](https://code.claude.com/docs/en/security-best-practices)
- [Sandboxing](https://code.claude.com/docs/en/sandboxing)
- [Sandbox Environments](https://code.claude.com/docs/en/sandbox-environments)

## Keeping humans in the loop

- [Goal](https://code.claude.com/docs/en/goal)
- [Routines](https://code.claude.com/docs/en/routines)
- [Scheduled Tasks](https://code.claude.com/docs/en/scheduled-tasks)
- [Headless Mode](https://code.claude.com/docs/en/headless-mode)

## Governance for teams and enterprise

- [Settings Files](https://code.claude.com/docs/en/settings#settings-files)
- [Server-Managed Settings](https://code.claude.com/docs/en/server-managed-settings)
- [Team Security](https://code.claude.com/docs/en/security#team-security)
