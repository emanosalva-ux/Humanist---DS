---
name: design-feature
description: Designs a feature end to end by chaining the ux-architect, ds-architect and figma-designer agents, pausing for the user's approval after each step. Run it with /design-feature <feature or Eywa user story> [target Figma file URL].
argument-hint: "<feature or Eywa user story> [Figma URL]"
disable-model-invocation: true
metadata:
  author: "practicanteux (GreenApps)"
  source: "ds-humanist"
  version: "1.0.0"
  created: "2026-11-29"
---

# Design a feature

Argument received: `$ARGUMENTS`

Agents cannot call each other: you launch them in order and pass each one what the previous one produced. **At every pause (⏸), stop, show the summary and wait for the user's reply.** Never move on without explicit approval.

Talk to the user in the language they use (usually Spanish).

## 0. Preparation

- If the argument does not make clear which feature to design, ask before starting.
- Identify the target Figma file. If it is not in the argument, ask for it before step 3. It can be any file that uses the library; the Humanist library itself is not modified in this step.
- Check that the Figma MCP is available. If it is not, ask the user to authorize it with `/mcp`.

## 1. UX: `ux-architect`

Launch `ux-architect` with the feature. It must:

- read the user stories in Eywa (`documental` server) if they are available;
- deliver `docs/ux/<feature>.md` with flows, screens, states, accessibility and acceptance criteria;
- separate the **existing components** it will use from the **components or patterns that are missing**.

⏸ **Pause 1.** Show the user:

- the stories considered;
- the flows and screens;
- the assumptions and open questions;
- the list of what is missing from the system.

Ask whether they approve the specification. If they request changes, launch `ux-architect` again with their feedback and repeat the pause.

## 2. Design system: `ds-architect` (only if something is missing)

If the specification needs nothing new from the system, skip this step and say so.

1. **Proposal.** Launch `ds-architect` with the approved specification and the list of what is missing. Ask **only for the proposal**: reuse, extend or create, with the before and after of each change to the documentation, tokens and Figma library. It must not apply anything.

⏸ **Pause 2.** Show the proposal. The user can approve all of it, part of it or none of it.

2. **Application.** If they approved anything, launch `ds-architect` again with the exact list of approved changes so it applies them. Anything not approved is recorded as a gap for the design.

## 3. Figma design: `figma-designer`

Launch `figma-designer` with:

- the approved specification;
- the changes applied by `ds-architect` and the remaining gaps;
- the target Figma file.

It must design every screen and state with the system's components and variables, following `design/foundations/naming.md`. Before delivering, it must run `design:accessibility-review` and `design:design-critique`.

⏸ **Pause 3.** Show:

- the links to the frames;
- the results of the accessibility review and the critique;
- the gaps found.

Ask whether they approve the design. If they request changes, launch `figma-designer` again with their feedback.

## 4. Wrap-up

Summarize:

- the specification (file path);
- the changes to the design system;
- the Figma links;
- the remaining gaps;
- the notes for `storybook-dev`.

If there are new or modified files in the repository, **ask for authorization** before committing. With authorization, push them on a new branch with a merge request:

```
git switch -c design/<feature>
git add <files>
git commit -m "Design: <feature>"
git push -u origin HEAD -o merge_request.create -o merge_request.target=main -o "merge_request.title=Design: <feature>"
```

Never push directly to `main`.

Implementing the code is not part of this command. It is done afterwards with `/sync-figma` and `storybook-dev`.
