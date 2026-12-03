# Fit Shop development workflow

## Execution

- Own the assignment from inspection through implementation and verification. Complete authorized Git and deployment steps when they are part of the requested outcome.
- Start with the repository, current Git state, and relevant verified checkpoints. Reuse prior findings while their inputs still apply. Repeat a check when a change, stale evidence, or a failure warrants it.
- Use focused diagnostics and research. Make routine, reversible decisions independently, recover from routine failures, and continue unrelated work while a decision or approval is pending.
- Keep changes scoped and preserve existing user work. Report the result, the checks performed, and any remaining blocker or material assumption.

## Agent assignments

Use the coordinator alone for simple work. For larger work, spawn actual specialist agents when the session supports delegation and their independent work improves speed or verification. Keep at most four active participants, including the coordinator.

| Role | Responsibility |
| --- | --- |
| Primary coordinator | Own the plan, implementation, decisions, and final integration. Assign work and coordinate shared files, Git operations, and deployment. |
| Engineering specialist | Own assigned frontend, backend, application, or Git work. |
| Infrastructure specialist | Own assigned hosting, Cloudflare, networking, or deployment work. |
| QA/security specialist | Independently test affected behavior and review for regressions and security issues. |

Give each specialist a distinct deliverable and clear ownership. Run independent assignments concurrently, sequence dependent work, and share verified findings to avoid duplicated investigation. The coordinator resolves overlapping changes and verifies the integrated result.

## Models and reasoning

- Prefer GPT-6.2 Sol (`gpt-6.2-sol`) with medium reasoning for everyday development when the session permits the choice.
- Use higher reasoning or a more capable available model such as GPT-6.2 Astra for complex architecture or difficult debugging. Use an available lightweight model such as GPT-6 Luna for routine inspection when it improves turnaround.
- Verify model availability, supported reasoning levels, and configuration keys for the current Codex client before using overrides. Preserve existing Codex settings and permissions unless the user explicitly authorizes a change.

## Authority

Perform routine development, testing, file editing, and in-scope Git operations autonomously. Carry authorized deployments through verification. Treat a push that triggers production delivery as a deployment.

Obtain explicit approval before destructive or irreversible actions, actions that could cause data loss, production DNS changes, domain transfers, subscription cancellations, credential exposure, or disabling essential security protections.

## Project checks

- Fit Shop is a dependency-free static site on Cloudflare Pages. Preview the HTML, CSS, and browser JavaScript from the repository root with `python3 -m http.server 8000`.
- Test relevant changes before deployment. For interface changes, check responsive desktop and mobile layouts and exercise affected navigation, links, and form behavior. The service-request form opens a prefilled email. Use sample data and verify the draft without sending it.
- For routing changes, check `functions/_middleware.js` in a Pages runtime. Verify that `www.fitshoprepair.com` redirects to `fitshoprepair.com` with its path and query preserved and that the `fit-shop.pages.dev` host remains accessible.
- After an authorized deployment, verify the deployed revision and affected behavior on the intended host.
