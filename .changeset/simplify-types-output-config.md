---
"quickbundle": patch
---

Simplify the types build output configuration. `rolldown-plugin-dts` now names declaration entries and drops JavaScript chunks by itself in `dtsOnly` mode, so the custom `entryFileNames` callback is removed. The emitted files are unchanged.
