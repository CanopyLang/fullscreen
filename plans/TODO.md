# canopy/fullscreen — TODO

## Status: Production Ready (v1.0.0)

Fullscreen API. Request, exit, toggle. Effect module with subscriptions.

---

## Code Quality

- [ ] **Type duplication** — `Fullscreen.can` re-declares State/Error/Options/NavigationUI types instead of re-exporting from `Fullscreen/Config.can`. Refactor to single source of truth.

---

## Features to Add

- [ ] Fullscreen orientation lock (landscape/portrait when in fullscreen)
- [ ] Keyboard lock in fullscreen (for games)
- [ ] Pointer lock in fullscreen (for games/3D)
- [ ] Fullscreen element nesting — track fullscreen element stack
- [ ] Cross-browser fullscreen CSS helpers (`:fullscreen`, `::backdrop`)

---

## Test Improvements

- [ ] Good coverage (1 test file, 60 tests) — maintain for new additions
