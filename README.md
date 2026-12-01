# Demo Angular Material CRUD

## 🗎 Description

- Standards: HTML5, CSS3
- Components: Angular 22, Angular Material, Tailwind CSS 4
- Software: Visual Studio Code
- See [Humans.txt](https://celtian.github.io/demo-angular-material-crud/humans.txt)
- Api taken from [here](https://jsonplaceholder.typicode.com)
- Deployed [here](https://celtian.github.io/demo-angular-material-crud/)

## 🛠️ Instalation

Definitelly works with Node `v24.0.2` & Bun `1.4.5`

```
bun install
```

_Consider to install vscode with recommended extensions in `.vscode/extensions.json` before you start_

_Consider to use `WSL` if you are developing on `Windows` to prevent unsupported commands in `package.json`._

## 🚀 Development server

```
bun run start
```

Tailwind CSS 4 is processed by `@tailwindcss/postcss` from `src/tailwind.css`. Global styles live in `src/styles.css`; component layout uses Tailwind classes in templates and `host` metadata.

`@ngx-translate/core` and `@ngx-translate/http-loader` stay on version 17 for compatibility with the localized router and `ngx-translate-version`.

## 📦 Build

```
bun run build
```

## 🚀 Deploy

only via Github Pipelines

## 🪪 License

Copyright &copy; 2023 - 2026 [Dominik Hladik](https://github.com/Celtian)

All contents are licensed under the [MIT license].

[mit license]: LICENSE
