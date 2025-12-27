# 🛒 RappiStore

![RappiStore Banner](docs/screenshots/image.png)

A modern e-commerce design system and store application inspired by **Rappi**, built with React, TypeScript, Tailwind CSS v4, and Turborepo.

---

## ✨ Features

- 🎨 **14 UI Components** - Fully customizable and accessible
- 📚 **Storybook Documentation** - Interactive component playground
- 🧪 **104 Unit Tests** - Comprehensive test coverage with Vitest
- 🛍️ **Demo Store App** - Fully functional e-commerce demo
- 🎯 **Design Tokens** - Consistent colors, spacing, and typography
- 📱 **Responsive Design** - Mobile-first approach
- ♿ **Accessibility** - WCAG compliant components

---

## 📦 Packages

| Package | Description |
|---------|-------------|
| `@rappi-ds/ui` | Core UI component library |
| `@rappi-ds/tokens` | Design tokens (colors, spacing, typography) |
| `@rappi-ds/store` | Demo e-commerce application |
| `apps/storybook` | Component documentation |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- pnpm 9+

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd ecommerce

# Install dependencies
pnpm install

# Build packages
pnpm build
```

---

## 🎨 Run Storybook

View and interact with all components in the Storybook documentation.

```bash
# Start Storybook dev server
pnpm storybook

# Or run directly
pnpm --filter storybook dev
```

📍 Opens at **http://localhost:6006**

---

## 🧪 Run Tests

Run the test suite with Vitest.

```bash
# Run all tests
pnpm --filter @rappi-ds/ui test

# Run tests in watch mode
pnpm --filter @rappi-ds/ui test:watch

# Run tests with coverage
pnpm --filter @rappi-ds/ui test:coverage
```

---

## 🛍️ Run the Store Application

Launch the demo e-commerce store.

```bash
# Start the store app
pnpm --filter @rappi-ds/store dev

# Or navigate to the app directory
cd apps/store
pnpm dev
```

📍 Opens at **http://localhost:3000**

---

## 🧩 Components

### General
| Component | Description |
|-----------|-------------|
| 🔘 Button | Versatile button with loading states and icons |
| 🃏 Card | Flexible container with Header, Body, Footer |
| 🏷️ Badge | Status indicators and tags |
| 📝 Text | Typography component |
| ⚠️ Alert | Contextual feedback messages |

### Form Components
| Component | Description |
|-----------|-------------|
| ✏️ Input | Text input with labels and validation |
| 📄 Textarea | Multi-line text input |
| 📋 Select | Dropdown selection with search |
| ☑️ Checkbox | Checkbox for boolean selection |
| 🔘 Radio | Radio buttons for single selection |
| 🔀 Switch | Toggle switch for on/off states |
| 🔢 QuantitySelector | Numeric input with increment/decrement |

### Overlay & Navigation
| Component | Description |
|-----------|-------------|
| 💬 Modal | Dialog overlay with focus trap |
| 📑 Tabs | Tabbed navigation interface |

---

## 🎨 Design Tokens

### Brand Colors (Rappi Red)

```css
--color-brand-500: #FF4940  /* Primary */
--color-brand-600: #ed2a21  /* Hover */
--color-brand-700: #c81f17  /* Active */
```

### Semantic Colors

| Token | Color | Usage |
|-------|-------|-------|
| `brand` | 🔴 #FF4940 | Primary actions |
| `positive` | 🟢 #22c55e | Success states |
| `negative` | 🔴 #ef4444 | Error states |
| `warning` | 🟡 #f59e0b | Warning states |
| `neutral` | ⚫ #737373 | Text, borders |

---

## 📁 Project Structure

```
ecommerce/
├── 📂 apps/
│   ├── 📂 storybook/          # Component documentation
│   └── 📂 store/              # Demo e-commerce app
├── 📂 packages/
│   ├── 📂 ui/                 # @rappi-ds/ui components
│   │   ├── 📂 src/components/ # React components
│   │   └── 📂 src/test/       # Test setup
│   └── 📂 tokens/             # @rappi-ds/tokens
├── 📂 docs/
│   └── 📂 screenshots/        # Documentation images
├── 📄 turbo.json              # Turborepo config
├── 📄 pnpm-workspace.yaml     # Workspace config
└── 📄 package.json            # Root package
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| ⚛️ React 18 | UI Library |
| 📘 TypeScript | Type Safety |
| 🎨 Tailwind CSS v4 | Styling |
| 📦 Turborepo | Monorepo Management |
| 📚 Storybook 8 | Documentation |
| 🧪 Vitest | Unit Testing |
| ⚡ Vite | Build Tool |
| 📦 pnpm | Package Manager |

---

## 📜 Scripts

| Command | Description |
|---------|-------------|
| `pnpm install` | Install all dependencies |
| `pnpm build` | Build all packages |
| `pnpm dev` | Start all dev servers |
| `pnpm storybook` | Start Storybook |
| `pnpm --filter @rappi-ds/ui test` | Run tests |
| `pnpm --filter @rappi-ds/store dev` | Start store app |

---

## 📄 License

MIT © RappiStore

---

<p align="center">
  Made with ❤️ using <strong>@rappi-ds/ui</strong> design system
</p>
