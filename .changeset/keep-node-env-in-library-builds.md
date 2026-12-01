---
"quickbundle": patch
---

Keep `process.env.NODE_ENV` in library builds.

Under rolldown default `browser` platform, `process.env.NODE_ENV` was replaced with `"development"` at build time, so development-only code (warnings, checks) shipped in every consumer production bundle. Libraries now target the `neutral` platform: `process.env.NODE_ENV` is left to the consumer bundler, which replaces it and removes the dead code, and `exports` resolve to their `default` condition. Dependencies without `exports` are resolved from their `module` field, then their `main` one. Standalone targets (`compile`) target the `node` platform.
