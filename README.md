# Hussein Ali — Portfolio

A responsive, dependency-free portfolio inspired by the Dark Minimal template. The site presents Hussein's academic interests and GitHub learning repositories.

## Preview locally

Open `index.html` in a browser, or run:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Add projects

Edit `projects.js` to feature a repository immediately. Each entry needs a display name, exact GitHub repository name, category and artwork type (`python`, `sql`, `terminal` or `code`). The site also discovers up to eight additional public, non-fork, non-archived repositories from the GitHub API. If the API is unavailable, the featured list still works. Private repositories are never fetched. To disable discovery, remove the `discover();` call at the end of `site.js`.

## Publish

Push changes to the `main` branch of `KinyanjuiAli/KinyanjuiAli.github.io`. GitHub Pages serves the repository root at https://kinyanjuali.github.io/. No build step or package installation is required.

## Credits

Design adapted from Dark Minimal by Andres Hernandez / ThemeWagon. The template's MIT license is in `licenses/dark-minimal.txt`. Montserrat is distributed under the SIL Open Font License.
