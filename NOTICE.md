# NOTICE

Sauda is a modified version of OpenAlgo (https://github.com/marketcalls/openalgo),
licensed under AGPL-3.0. Modified by Abhishek Kansariwala, 2026-11-30.

Sauda as a whole is licensed under the GNU Affero General Public License,
version 3 (see `License.md`). The complete corresponding source code of Sauda
is available at https://github.com/AbhishekKansariwala/sauda, and the running
application links to it from every page footer ("Source code").

Changes made to the original work include, among others: renaming the product,
its modules, files, settings, database and service names; a new visual identity
and theme; vendoring and renaming the third-party packages listed below; the
Order Guard feature (daily order/loss limits and market-session checks); and
rewritten documentation.

## Third-party components

The following components are distributed inside this repository in modified
form. Each keeps its own license. Their original license texts and notices,
including the original copyright lines, are reproduced unmodified in
`third_party/`.

### sauda-sdk (`sdk/`)

- Origin: the `openalgo` Python package, version 2.4.1
  (https://pypi.org/project/openalgo/, source
  https://github.com/marketcalls/openalgo-python-library).
- License: MIT. Original copyright and permission notice:
  `third_party/sauda-sdk/LICENSE`
  ("Copyright (c) 2024-2026 Rajandran R").
- Modifications (2026, Abhishek Kansariwala): package renamed to `sauda_sdk`,
  Rust crates and native module renamed, branding and URLs changed, the build
  made pure-Python by default with the Rust core optional.

### sauda-charts (`frontend/vendor/sauda-charts/`)

- Origin: the `openalgo-charts` npm package, version 2.7.5
  (https://github.com/marketcalls/openalgo-charts).
- License: Apache License 2.0: `third_party/sauda-charts/LICENSE`.
- Original NOTICE file, reproduced in `third_party/sauda-charts/NOTICE`:

  > OpenAlgo Charts
  > Copyright 2026 OpenAlgo
  >
  > This product includes software developed as part of the OpenAlgo project.
  >
  > This is original, clean-room code with no third-party charting library
  > dependencies.

- Modifications (2026, Abhishek Kansariwala): package, file names, identifiers
  and strings renamed; source maps and standalone bundles removed.

### sauda-script (`frontend/vendor/sauda-script/`)

- Origin: the `openalgo-script` npm package, version 0.9.0
  (https://github.com/marketcalls/openscript).
- License: Apache License 2.0: `third_party/sauda-script/LICENSE`.
- Original NOTICE file, reproduced in `third_party/sauda-script/NOTICE`:

  > OpenScript
  > Copyright 2026 OpenScript contributors

- Modifications (2026, Abhishek Kansariwala): the language and package renamed
  to SaudaScript / `sauda-script`, identifiers and strings renamed, source maps
  removed.

### saudascript (`saudascript-py/`)

- Origin: the `openscript` Python package, version 0.9.0
  (https://pypi.org/project/openscript/, source
  https://github.com/marketcalls/openscript).
- License: Apache License 2.0: `third_party/saudascript-py/LICENSE`, with the
  project NOTICE in `third_party/saudascript-py/NOTICE` (same text as for
  sauda-script above).
- Modifications (2026, Abhishek Kansariwala): package renamed to `saudascript`,
  identifiers and strings renamed.

Other dependencies (Python packages from PyPI and npm packages from the npm
registry) are installed by `uv`/`pip` and `npm` and are not redistributed in
this repository; their licenses ship with the installed packages.
