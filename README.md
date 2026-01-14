# huggies_dex

alternative front end for ref dex smart contract, and web app for huggies meme project

---

### DEV

```sh
# svelte ui
bun i
bun run dev
bun run build
bun run typecheck
bun run svelte-check
bun run preview
bun run clean

bunx prettier . --write
bunx prettier . --check
```

other
```sh
# bndl
makebndl "dist/index.html:html" "dist/manifest.json:json" "dist/sw.js:js" "dist/static/css/*.css:css" "dist/static/js/*.js:js" "dist/static/js/**/*.js:js" "dist/static/js/**/*.txt:txt" "dist/*.svg:svg" -o dist.bndl

# w3
w3 space use TEMP
w3 up dist

# netlify
netlify deploy
netlify deploy --prod
```



---

copyright 2025 by sleet.near
