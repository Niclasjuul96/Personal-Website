# Personal website

Angular portfolio site with a private dashboard behind Google login.

This file is only a table of contents. The details are in `../brain/personal-website.md`, a private repo in the same folder as this project.

- Find the section you need below, search the note for that heading, and read that section. Always read **Status** and **Next step** first.
- Write new details in the brain note, not here. Change this file only when a section is added, renamed or removed.
- If `../brain` is missing, say so instead of guessing.

## Always

- Port 4200 is Niclas's own dev server. For browser checks, use the `personal-website-test` launch config on port 4300.
- Changes to `firestore.rules` and `storage.rules` only take effect when pasted into the Firebase console by hand.
- This repo is public. Never copy text from the brain into it.

## Sections

| Section in the note | Read it for |
|---|---|
| Status | Where the site and CV stand |
| Next step | What to do next |
| Commands | Install, start, build, test |
| Dev server | Ports, and which one to leave alone |
| What the app is | Public pages and the dashboard |
| Routing and guards | Routes, `allowedGuard`, `ownerGuard` |
| Google login | The two consent steps, and why |
| Data: Firestore and Storage | Services, allowlist, projects, ids |
| Security model | What actually protects the data |
| Portfolio page | Dashboard-managed projects, embedded previews |
| CV page | Versions, print layout, the `NG0100` gotcha |
| Build config | Budgets, change detection |
| Small things noticed, not requested | Minor known issues |
