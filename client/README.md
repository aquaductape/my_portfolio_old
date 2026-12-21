### My Portfolio

### GitHub Pages archive

Run these commands from the repository root with Node 22 and Yarn Classic.

```sh
yarn --cwd client install --frozen-lockfile --ignore-scripts
npm run build:pages
```

Publish only the contents of `client/build/`, including `.nojekyll`, at the
root of the `gh-pages` branch. The site lives at
`https://aquaductape.github.io/my_portfolio_old/`.

The archive requests no indexing and omits the live coding activity chart,
which relied on a separate server. It keeps browser preferences separate from
other GitHub Pages projects. The regular client build still supports the chart.
