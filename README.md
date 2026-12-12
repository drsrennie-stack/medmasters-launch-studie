# Launch Studio

Landing page for Launch Studio by MedMasters Collaborative. Plain HTML, no build step.

## Files

| File | What it is |
|------|------------|
| `index.html` | The whole page: layout, styles and scripts in one file |
| `sharilyn.jpg` | Founder photo used in the "Who you work with" section |
| `compliance-notes.md` | WCAG 2.2 accessibility notes for this page |

## How to publish on GitHub Pages

1. Upload all files to the root of the repo.
2. In the repo, go to Settings, then Pages.
3. Under "Build and deployment," choose "Deploy from a branch," pick `main` and `/ (root)`, then Save.
4. The site goes live at `https://drsrennie-stack.github.io/REPO-NAME/` in a minute or two.

To embed in Kajabi, use an iframe pointing to that URL. The page already sends its height to the parent page (id `medmasters-launch-studio`).

## How to change words

1. Open `index.html` on github.com and press the pencil icon.
2. Press Cmd+F and search for the words you want to change.
3. Type the new words between the tags. Leave the `<` and `>` parts alone.
4. Press "Commit changes."

## Fill in before launch

- **Prices:** search `data-sample`. Replace each `$000` and delete the "Sample price, to confirm" line under it.
- **Budget picker:** search `BUDGET CUTOFFS`. The $500 and $1,500 amounts are samples.
- **Consult form:** not connected yet. Swap it for a Kajabi form embed or your booking link.
- **Photo on Kajabi:** if the photo does not show inside Kajabi, change `src="sharilyn.jpg"` to the full GitHub Pages address of the photo.
