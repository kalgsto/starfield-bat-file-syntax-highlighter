# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [v1.0.1] - 2026-11-30

### Added
- Added `.sfbat` file extension, Game Pass (`Starfield/Content/*.txt`), dedicated batch folder (`Starfield/bats/*.txt`, `starfield-bats/*.txt`), and `firstLine` (`; starfield` / `; sfbat` / `; console batch`) activation triggers.
- Added `#ref-commands` TextMate rule before `#commands` so numeric and hex FormID command targets (`00000014.additem`, `14.modav`, `FF001A2B.disable`) highlight as `constant.language.id.starfield`.
- Added leading `#` comment support alongside `;` comments.
- Added Node unit test suite (`test/grammar.test.js`), `.gitattributes`, `.gitignore`, `.vscodeignore`, and full `package.json` repository metadata.

### Changed
- Narrowed `filenamePatterns` from `**/Starfield/*.txt` to Steam/Xbox game directories and dedicated batch folders to eliminate activation collisions with `%LOCALAPPDATA%\Starfield\Plugins.txt`.
- Removed committed `.vsix` binary from Git tracking and updated `README.md` to install from GitHub Releases.

## [v1.0.0] - 2026-09-20

### Added
- Initial release with Starfield console batch TextMate grammar and language configuration.
