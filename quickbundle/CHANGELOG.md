# quickbundle

## 3.2.4

### Patch Changes

- [`77a7229`](https://github.com/adbayb/quickbundle/commit/77a7229b08c70442f07803fc6deadf3a3591b79f) Thanks [@adbayb](https://github.com/adbayb)! - Update rollup and rolldown dependencies.

## 3.2.3

### Patch Changes

- [`425f93a`](https://github.com/adbayb/quickbundle/commit/425f93a262e4e0f43d728a6c8794795041a3082f) Thanks [@adbayb](https://github.com/adbayb)! - Update rolldown, rolldown-plugin-dts, and rollup-plugin-node-externals dependencies.

- [#46](https://github.com/adbayb/quickbundle/pull/46) [`0de7950`](https://github.com/adbayb/quickbundle/commit/0de79500a42ca07829b026b3f4dfa724daf481b5) Thanks [@adbayb](https://github.com/adbayb)! - Keep `process.env.NODE_ENV` in library builds.

    Under rolldown default `browser` platform, `process.env.NODE_ENV` was replaced with `"development"` at build time, so development-only code (warnings, checks) shipped in every consumer production bundle. Libraries now target the `neutral` platform: `process.env.NODE_ENV` is left to the consumer bundler, which replaces it and removes the dead code, and `exports` resolve to their `default` condition. Dependencies without `exports` are resolved from their `module` field, then their `main` one. Standalone targets (`compile`) target the `node` platform.

- [`7140915`](https://github.com/adbayb/quickbundle/commit/714091509d7433fc8c2b7a87c9dabd6e00bd5bbc) Thanks [@adbayb](https://github.com/adbayb)! - Simplify the types build output configuration. `rolldown-plugin-dts` now names declaration entries and drops JavaScript chunks by itself in `dtsOnly` mode, so the custom `entryFileNames` callback is removed. The emitted files are unchanged.

## 3.2.2

### Patch Changes

- [`9caaa91`](https://github.com/adbayb/quickbundle/commit/9caaa91645d1d7a7f0984a2eabd3c6b14fefd216) Thanks [@adbayb](https://github.com/adbayb)! - Update rolldown-plugin-dts to remove yuka deprecation warnings.

- [`2be1396`](https://github.com/adbayb/quickbundle/commit/2be13960e5615b1060af3805a7170fe5699174ed) Thanks [@adbayb](https://github.com/adbayb)! - Filter out the `rolldown-plugin-dts` TypeScript 7 experimental warning and `Emit types with ...` logs during build. The compiler version is now shown in the `Bundle assets (with typescript@x.y.z)` task label instead. Other plugin logs still reach the console.

## 3.2.1

### Patch Changes

- [`2c07a7a`](https://github.com/adbayb/quickbundle/commit/2c07a7ae3c43f4bc6d2e0d97d7df02078e6e9962) Thanks [@adbayb](https://github.com/adbayb)! - Update rolldown and rolldown-plugin-dts dependencies.

## 3.2.0

### Minor Changes

- [`13c65b1`](https://github.com/adbayb/quickbundle/commit/13c65b1bb8029eab099e2a1fec03f258cc51bb80) Thanks [@adbayb](https://github.com/adbayb)! - Refresh the UI and update rolldown dependencies.

## 3.1.1

### Patch Changes

- [`0eb6318`](https://github.com/adbayb/quickbundle/commit/0eb6318302c980e014a7d5028528f5aac324c970) Thanks [@adbayb](https://github.com/adbayb)! - Replace `gzip-size` dependency with built-in alternative (node:zlib).

## 3.1.0

### Minor Changes

- [`c70f8cb`](https://github.com/adbayb/quickbundle/commit/c70f8cb1fcef766eeea14b8eaf8d8533c323f7f0) Thanks [@adbayb](https://github.com/adbayb)! - Use pnpm pack-app to compile binaries instead of custom logic (it allows removing vulnerable decompress dependency).

### Patch Changes

- [`9f62eb1`](https://github.com/adbayb/quickbundle/commit/9f62eb1f3c6546b4fcfd9ba33a134bf09ebdeff3) Thanks [@adbayb](https://github.com/adbayb)! - Update dependencies including rolldown-plugin-dts to support TypeScript v7.

## 3.0.0

### Major Changes

- [`465326c`](https://github.com/adbayb/quickbundle/commit/465326c2ca2c69a836871a48f682f1007b428b40) Thanks [@adbayb](https://github.com/adbayb)! - Migrate to rolldown.

### Patch Changes

- [`cd884da`](https://github.com/adbayb/quickbundle/commit/cd884da31d351242a1c173630a5d5d6f5cad803e) Thanks [@adbayb](https://github.com/adbayb)! - Update typescript optional peer dependency to allow ^6.0.0 and ^7.0.0.

- [`e01ceeb`](https://github.com/adbayb/quickbundle/commit/e01ceebfe6a13e4296e8b2eeec77de59a5fb604a) Thanks [@adbayb](https://github.com/adbayb)! - Update dependencies.

## 2.16.0

### Minor Changes

- [`8b15817`](https://github.com/adbayb/quickbundle/commit/8b158177b0d451ab44dbd223dff4d9fabfdb4fae) Thanks [@adbayb](https://github.com/adbayb)! - Support building dynamic imports.

- [`552a1f9`](https://github.com/adbayb/quickbundle/commit/552a1f9892fa0d124fc69e1cada27551d168f305) Thanks [@adbayb](https://github.com/adbayb)! - Update dependencies.

### Patch Changes

- [`953d259`](https://github.com/adbayb/quickbundle/commit/953d25997de960f12aafb8f882a3c13183eecdc1) Thanks [@adbayb](https://github.com/adbayb)! - Preserve import attributes keyword `with` instead of deprecated `assert` transformation during the build.

## 2.15.0

### Minor Changes

- [`8ddd449`](https://github.com/adbayb/quickbundle/commit/8ddd449fc219d513a82aa995a7b4e6e494221fc4) Thanks [@adbayb](https://github.com/adbayb)! - Update dependencies.

## 2.14.0

### Minor Changes

- [`b36be21`](https://github.com/adbayb/quickbundle/commit/b36be2158a066454b840b79a013152f57969711a) Thanks [@adbayb](https://github.com/adbayb)! - Update dependencies including SWC.

## 2.13.0

### Minor Changes

- [`bcec0ee`](https://github.com/adbayb/quickbundle/commit/bcec0eebb540a25ebce4bda2e0941a33be58ce6d) Thanks [@adbayb](https://github.com/adbayb)! - Update dependencies including rollup, rollup plugins, and swc.

## 2.12.0

### Minor Changes

- [`8a2cf9d`](https://github.com/adbayb/quickbundle/commit/8a2cf9ddd35c3b2cbc2f21f73741bb319208c895) Thanks [@adbayb](https://github.com/adbayb)! - Update binary contract.

## 2.11.0

### Minor Changes

- [`b1927e7`](https://github.com/adbayb/quickbundle/commit/b1927e71f89a304959e4d14750173b14e73d78f3) Thanks [@adbayb](https://github.com/adbayb)! - Update dependencies.

### Patch Changes

- [`195592b`](https://github.com/adbayb/quickbundle/commit/195592bdddd0e091b354568db81d917065d4b80a) Thanks [@adbayb](https://github.com/adbayb)! - Make the CLI runnable for winOS users.

## 2.10.0

### Minor Changes

- [`d3fe291`](https://github.com/adbayb/quickbundle/commit/d3fe291ce83f6b27849d62a3a079f872a2ef0bef) Thanks [@adbayb](https://github.com/adbayb)! - Update dependencies.

### Patch Changes

- [`38ec6dd`](https://github.com/adbayb/quickbundle/commit/38ec6dd1904c74fdc26da26759de6cb2900861a6) Thanks [@adbayb](https://github.com/adbayb)! - Fix wrong declaration type resolution relative to symlinks.

## 2.9.0

### Minor Changes

- [`919d4ea`](https://github.com/adbayb/quickbundle/commit/919d4ea9a53aba699cd88fee5398dea78e739da0) Thanks [@adbayb](https://github.com/adbayb)! - Update dependencies including rollup, swc, and termost.

- [`569e2f6`](https://github.com/adbayb/quickbundle/commit/569e2f6f892de07a540e2c0ff9828e2bf999257e) Thanks [@adbayb](https://github.com/adbayb)! - Update dependencies including @swc/core and rollup.

## 2.8.0

### Minor Changes

- [`3b75337`](https://github.com/adbayb/quickbundle/commit/3b753371b98a5c341324945f1ebd6166d3fed834) Thanks [@adbayb](https://github.com/adbayb)! - Add cross-compilation feature.

## 2.7.0

### Minor Changes

- [`71fed0b`](https://github.com/adbayb/quickbundle/commit/71fed0b71441e34ac6e49358c10b888c236810e6) Thanks [@adbayb](https://github.com/adbayb)! - Update dependencies including rollup and swc.

- [`bc06d62`](https://github.com/adbayb/quickbundle/commit/bc06d6251f5af6e33c73cb7e28a8b3e713d3de76) Thanks [@adbayb](https://github.com/adbayb)! - Add `compile` command to build standalone executables.

## 2.6.0

### Minor Changes

- [`dddf6fa`](https://github.com/adbayb/quickbundle/commit/dddf6faa6a50f409e85701be36941b4bee951521) Thanks [@adbayb](https://github.com/adbayb)! - Better format size output by including kB unit whenever it makes sense.

## 2.5.2

### Patch Changes

- [`a6f51b4`](https://github.com/adbayb/quickbundle/commit/a6f51b47ae9f33b28724c0c5beaa212b489a3af2) Thanks [@adbayb](https://github.com/adbayb)! - Prevent `exports.xxx.types` high priority resolution for non-dts bundle target.

## 2.5.1

### Patch Changes

- [`cc3fc51`](https://github.com/adbayb/quickbundle/commit/cc3fc51b7fc1ff1094c62d3491c5413663012eab) Thanks [@adbayb](https://github.com/adbayb)! - Add missing `@swc/core` dependency.

## 2.5.0

### Minor Changes

- [`2bf11dd`](https://github.com/adbayb/quickbundle/commit/2bf11dd8e039e2c6b4cdbb48360b1fa03b526ce0) Thanks [@adbayb](https://github.com/adbayb)! - Update bin entry point.

## 2.4.1

### Patch Changes

- [`752a91f`](https://github.com/adbayb/quickbundle/commit/752a91fc27a6d258426688f5814aa8e4716e7510) Thanks [@adbayb](https://github.com/adbayb)! - Fix `picomatch` peerDependency warning.

## 2.4.0

### Minor Changes

- [`5baccca`](https://github.com/adbayb/quickbundle/commit/5bacccae092a84f0e19e04c87739a543a1ea59e4) Thanks [@adbayb](https://github.com/adbayb)! - Add support for lighter single export syntax.

## 2.3.0

### Minor Changes

- [`5306e0f`](https://github.com/adbayb/quickbundle/commit/5306e0f9a7b7bbba81cb9c11e42c7601b7e27d27) Thanks [@adbayb](https://github.com/adbayb)! - Add support for the `default` export field contract.

## 2.2.0

### Minor Changes

- [`75176d9`](https://github.com/adbayb/quickbundle/commit/75176d9f36cadcef4c03136bb2031ee53182dcee) Thanks [@adbayb](https://github.com/adbayb)! - Add a TypeScript peer dependency contract to set the lowest acceptable TypeScript version able to process `exports` package.json field.

### Patch Changes

- [`e1b4605`](https://github.com/adbayb/quickbundle/commit/e1b4605d4066e2a3473ab005d20b8d855a706dcf) Thanks [@adbayb](https://github.com/adbayb)! - Fix some error feedback typo.

## 2.1.0

### Minor Changes

- [`2863feb`](https://github.com/adbayb/quickbundle/commit/2863feba5443375463df7f0ed99da8238ac02d78) Thanks [@adbayb](https://github.com/adbayb)! - Provide developer feedback if no source field is configured in the package exports contract.

## 2.0.0

### Major Changes

- [#7](https://github.com/adbayb/quickbundle/pull/7) [`5a7709c`](https://github.com/adbayb/quickbundle/commit/5a7709cb31e2db9e23b9444e5f12680f66032aab) Thanks [@adbayb](https://github.com/adbayb)! - v2 release (Rollup and SWC migration).
