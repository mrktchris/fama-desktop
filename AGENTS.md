# Fama agent guidance

Fama is a local-first desktop observer and narrator for coding-agent activity.
Preserve user privacy, provider attribution, live-only transcript semantics,
and the packaged-app secret scan whenever changing the system.

Cloud provider model names and price estimates belong to
`lib/cloud-narration.js`. The viewer consumes that Interface instead of
duplicating provider constants. As of 2026-08-11, the catalog lists
`gpt-4o-mini-tts` without a deprecation badge and its detail page labels it
"Default." Recheck the exact catalog entry, not an adjacent model badge,
before changing defaults, availability labels, or estimates.

Desktop updates are opt-in twice: once before download and once before
restart/install. A tagged release must pass tests, audits, packaging, and the
packaged-artifact secret scan before publication.

The interface identity and interaction rules live in `docs/VISUAL-SYSTEM.md`.
Ship only optimized image derivatives, use the SVG symbol family for small controls, and keep
Messages/Activity as two projections of the same live-only event stream.

The source server supports Node 18+. Electron development and packaging use
Node 22.12+; the packaged app starts the server with Electron's bundled Node
runtime and must not depend on a separate `node.exe` from `PATH`.

Read root `CONTEXT.md` and the decisions under `docs/adr/` before changing
module boundaries. Issues live in this repository's GitHub Issues.
