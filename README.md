# React TypeScript Library Factory

This project serves as a modern, opinionated boilerplate for building production-ready React libraries. It is pre-configured with the latest tools and best practices to ensure a smooth development experience and high-quality output.

## 🚀 Features

- **Core**: [React 19](https://react.dev/) & [TypeScript 5.9](https://www.typescriptlang.org/)
- **Build System**: [Vite 6](https://vitejs.dev/) (Library Mode) for blazing fast builds
- **State & Data**:
  - [TanStack Query v5](https://tanstack.com/query/latest)
  - [TanStack Form](https://tanstack.com/form/latest)
- **Styling**:
  - [Tailwind CSS v4](https://tailwindcss.com/)
  - [Radix UI](https://www.radix-ui.com/) Primitives
  - [Lucide React](https://lucide.dev/) Icons
  - `clsx` & `tailwind-merge` for class management
- **Quality Control**:
  - [ESLint 9](https://eslint.org/) (Flat Config)
  - [Husky](https://typicode.github.io/husky/) & [Lint-Staged](https://github.com/okonet/lint-staged) for git hooks
  - [Commitlint](https://commitlint.js.org/) for conventional commits
  - [Standard Version](https://github.com/conventional-changelog/standard-version) for versioning and changelogs
- **Monorepo Ready**: Structure supports multiple packages (configured with basic workspace/turbo setup).

## 📂 Project Structure

```bash
├── packages/
│   └── any-library/  # Example library package
│       ├── src/                 # Source code
│       ├── dist/                # Output files (ESM, CJS, DTS)
│       └── package.json
├── package.json                 # Root configuration
└── ...
```

## 🛠️ Usage

### Installation

Install dependencies using npm:

```bash
npm install
```

### Development

To start the development server (playground) for the example library:

```bash
npm run dev -w packages/react-tanstack-library
```

### Transformation/Build

To build the library for production (outputs to `dist/`):

```bash
npm run build -w packages/react-tanstack-library
```

### Linting

Run ESLint across the project:

```bash
npm run lint
```

### Releasing

To bump version and generate CHANGELOG.md:

```bash
npm run release
```

## 📦 Creating a New Library

1.  Duplicate the `packages/react-tanstack-library` folder.
2.  Update the `name` and `version` in the new `package.json`.
3.  Start developing your components in `src/`.
4.  Export your components in `src/index.ts`.

## 📄 License

MIT
