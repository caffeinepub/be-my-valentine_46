# Specification

## Summary
**Goal:** Make the Valentine proposal experience more personal and romantic by defaulting the name to “Mansvi,” expanding the post-Yes confirmation message, and enhancing the UI styling/motion while keeping existing interactions.

**Planned changes:**
- Default the displayed proposal name to “Mansvi” when the `name` URL query parameter is absent, while continuing to use `?name=...` when provided.
- Expand the post-Yes screen to a longer, multi-sentence English confirmation message that includes the displayed name (query param or default).
- Enhance romantic styling and motion on both proposal and post-Yes screens (e.g., softer/glow effects, refined gradients, improved typography/spacing) without changing core layout or existing behaviors (floating hearts, evasive No button, Yes flow).

**User-visible outcome:** Opening the page without a `?name=` shows “Mansvi” by default, saying “Yes” leads to a longer English love confirmation that includes the name, and the overall UI feels more loving while all current interactions still work the same.
