# Changelog

All notable changes to Compare are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.3.0] - 2026-12-03

### Changed

- The interface uses the Caido design system, so colours, type and spacing match Caido and follow the active theme, including light mode.
- Added, deleted and modified lines use the Caido success, danger and warn colours.

## [1.2.0] - 2026-10-03

Requires Caido 0.57 or later.

### Added

- Items are saved per project. Existing items are copied into the first project you open after updating, and the original files are kept as a backup.
- A Wrap lines option in the comparison window.
- Lines are aligned side by side, with a blank filler where a line was added or removed.
- Change counts follow the comparison mode: lines, words or bytes.
- Item types are shown as coloured tags.

### Changed

- Large comparisons run in the background with a Cancel button, so Caido stays responsive on huge responses.
- Large items are uploaded through Caido instead of being sent directly, and the 10 MB limit is measured in bytes.
- Sync Views scrolls both sides together, vertically and horizontally.
- Moving items between panels is a single action.
- Text in the comparison window can be selected and copied, and scrollbars are always visible.

### Fixed

- Caido froze when comparing very large responses.
- "Payload too large" errors when adding big files or responses.
- Ignore case and Ignore whitespace changed the text shown in the result.
- Right-click acted on the selection instead of the row that was clicked.
- Items appeared in every project instead of the one they were added to.
