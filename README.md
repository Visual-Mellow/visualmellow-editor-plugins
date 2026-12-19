# visualmellow-editor-plugins

## Phase 1: Repository Foundation and UI Development

This monorepo contains editor plugins for VisualMellow, an AI-powered audio generation and post-production platform.

## Repository Structure

```
visualmellow-editor-plugins/
├── package.json          - Root package configuration
├── pnpm-workspace.yaml   - PNPM workspace configuration
├── tsconfig.base.json    - Base TypeScript configuration
├── packages/
│   ├── ui/               - Shared UI component library
│   ├── design-tokens/    - Design token definitions
│   ├── shared-types/     - Shared TypeScript types
│   ├── api-client/       - API client for backend services
│   └── shared-core/      - Shared core logic
├── apps/
│   ├── design-preview/   - Standalone design preview application
│   ├── premiere-uxp/     - Premiere Pro UXP plugin (Phase 2+)
│   └── resolve-electron/ - DaVinci Resolve Electron plugin (Phase 2+)
├── docs/                 - Documentation
└── README.md             - This file
```

## Getting Started

### Installation

```bash
pnpm install
```

### Development

```bash
# Run the design preview standalone app
pnpm --filter design-preview dev

# Or run all workspaces
pnpm dev
```

### Building

```bash
pnpm build
```

### Available Apps

- **design-preview** - Standalone UI prototype running at http://localhost:5173
- **premiere-uxp** - Premiere Pro UXP plugin (development mode)
- **resolve-electron** - DaVinci Resolve Electron plugin (development mode)

## Screens

The prototype includes 6 main screens:

1. **Home/Workspace** - Project overview and quick actions
2. **Generate** - Audio generation interface with prompt, duration, and category selection
3. **Generation Progress** - Real-time generation state monitoring
4. **Audio Results** - Generated audio with waveform and actions
5. **Audio Library** - Browse and search generated audio assets
6. **Settings** - Plugin configuration and account settings

## Design Philosophy

- Dark graphite background with subtle surface differentiation
- Professional creative software aesthetic, not a generic AI chatbot
- Inter for interface elements, JetBrains Mono for technical metadata
- Compact layout designed for editing software panels (300-420px typical width)
- Reusable components independent of host applications

## Phase 1 Completion

This phase establishes the technical foundation, design tokens, UI component library, and all 6 interactive screens using mock data and mock generation workflows. No actual backend connectivity or host application integration is included.

## Learn More

- [pnpm Workspaces](https://pnpm.io/workspaces)
- [Vite Documentation](https://vitejs.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Lucide Icons](https://lucide.dev/)
```
