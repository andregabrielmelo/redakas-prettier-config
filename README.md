# @redakas/prettier-config

Shared Prettier configuration.

```bash
npm install --save-dev prettier @redakas/prettier-config
```

```json
// package.json
{ "prettier": "@redakas/prettier-config" }
```

| Option                | Value                                                               |
| --------------------- | ------------------------------------------------------------------- |
| `printWidth`          | 100                                                                 |
| `tabWidth`, `useTabs` | 2 spaces                                                            |
| `singleQuote`         | `true`                                                              |
| `semi`                | `true`                                                              |
| `trailingComma`       | `all`                                                               |
| `endOfLine`           | `lf`                                                                |
| `*.html`              | Angular's parser, so control flow (`@if`, `@for`) formats correctly |

To change one option, use a `.prettierrc.mjs` that spreads it:

```js
import config from '@redakas/prettier-config' with { type: 'json' };
export default { ...config, printWidth: 120 };
```

Copied from Cartly's `frontend/.prettierrc`.
