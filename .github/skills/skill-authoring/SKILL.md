---
name: skill-authoring
description: 'Create reusable SKILL.md files from a real workflow. Use when turning a multi-step process, checklist, debugging method, or review pattern into a discoverable agent skill.'
argument-hint: 'What workflow should become a reusable skill?'
user-invocable: true
disable-model-invocation: false
---

# Skill Authoring

## When to Use
- A repeatable workflow is emerging from a conversation or project process
- You need to package a debugging, review, or implementation method for reuse
- You want a skill to be on-demand, not always enabled for every task
- The process is more than a one-off prompt but less than a permanent project-wide rule

## Scope and Location
- Workspace-scoped skill: `.github/skills/<skill-name>/SKILL.md`
- Personal skill: `~/.copilot/skills/<skill-name>/SKILL.md`
- Use a workspace skill when the workflow is for this project or team
- Use a personal skill when the workflow is reusable across multiple workspaces

## Procedure
1. Review the conversation or workflow and identify the actual repeatable method.
2. Extract the step-by-step process, including the sequence of actions and any required context.
3. Identify decision points and branching logic, such as when to choose one approach over another.
4. Capture completion criteria or quality checks so the skill knows when the task is done.
5. Draft the `SKILL.md` with valid YAML frontmatter and a clear body.
6. Ensure the skill name matches the folder name and the description includes discoverable trigger words.
7. Review for ambiguity and ask clarifying questions if the workflow is not yet precise.
8. Finalize by summarizing the outcome, sample prompts, and related customizations.

## Decision Points
- If the task is a single focused action, use a prompt instead of a skill.
- If the policy applies broadly to most work in the project, use an instruction instead of a skill.
- If the workflow needs isolated context or restricted tools, consider a custom agent.
- If the workflow is multi-step and reusable, a skill is the right fit.

## Quality Checks
- The skill has a clear purpose and a discoverable description.
- The procedure is concrete and sequential.
- Decision points and branching logic are explicit.
- Quality checks or completion criteria are included.
- The file is stored in the correct folder and uses the correct naming pattern.
- The content is written so another agent can follow it without extra context.

## Example Structure
```markdown
---
name: example-skill
description: 'Describe what this workflow does and when to use it.'
---

# Example Skill

## When to Use
- Use this when...

## Procedure
1. Step one
2. Step two
3. Step three

## Completion Checks
- Verify...
```

## Finalization
When the draft is ready:
- explain what the skill produces;
- suggest example prompts for using it;
- recommend related customizations, such as instructions, prompts, or agents, if they would improve the workflow.

This skill is intended to turn a good process into a reusable, discoverable workflow that can be invoked on demand.
