# Instructions for coding agents

## Generated files: never edit them by hand

These files are build output. CI does not rebuild them: what is committed is what ships.

| Output | Built from | Toolchain | Build |
| --- | --- | --- | --- |
| `src/js/dist/` | `src-js/webpack/src/` | Node 12 (`src-js/webpack/.nvmrc`) | `cd src-js/webpack && nvm use && npm ci && npm run build` |
| `src/admin/js/1/` | `src-js/` (root app) | Node 18 (`.nvmrc`) | `nvm use && npm ci && npm run build` |
| `src/js/wordlift-reloaded*.js`, `src/css/` | `src/coffee/`, `src/less/` | Grunt (`Gruntfile.js`) | `npm run coffee:build` |
| `src/vendor/` | `src/composer.json` | Composer | `cd src && composer install` |

On Windows, nvm-windows may not read `.nvmrc`: run `nvm use <version>` with the version from the `.nvmrc` above.

Rules:

1. Change the source, never the output. Do not patch minified or bundled files, not even a one-line fix.
2. Rebuild with the pinned toolchain. Do not work around it: no other Node version, no `--ignore-scripts`, no swapped
   loaders or compilers.
3. Rebuild every bundle that includes the changed source. Several bundles share code (for example
   `src-js/webpack/src/block-editor/api/` is in `block-editor.js` and `no-editor-analysis*.js`): search `src/js/dist/`
   for the code you changed.
4. Commit the source and the rebuilt output together. Check the diff of the output: only the bundles you expect should
   change. Say in the pull request if library versions in the output changed.
   - Webpack writes `*.asset.php` on one line, which fails the CI linter (`composer lint src/`). Format the changed
     ones with `composer format <files>`. The husky pre-commit hook does this, but only if it is installed
     (`npm run prepare`); check with `git config core.hooksPath`.
   - Leave out `*.asset.php` files whose content did not change: the build rewrites all of them, but only those of
     changed bundles get a new `version` hash.
5. If the build fails, or it changes bundles or library versions you did not expect, stop and ask. Do not work around
   it.
