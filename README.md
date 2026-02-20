<div align="center">

# Supememory

### Your Personal Content Knowledge Graph

Save, organize, and visually connect content from anywhere with AI-powered categorization.

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![Convex](https://img.shields.io/badge/Convex-Database-ff6b6b?style=for-the-badge)](https://convex.dev/)
[![Clerk](https://img.shields.io/badge/Clerk-Auth-6c47ff?style=for-the-badge)](https://clerk.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=for-the-badge&logo=typescript&logoColor=white)](https://typescriptlang.org/)
[![Tailwind](https://img.shields.io/badge/Tailwind-CSS-38bdf8?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

[Demo](#) · [Documentation](#features) · [Report Bug](../../issues) · [Request Feature](../../issues)

</div>

---

## The Problem

You save content everywhere—tweets, YouTube videos, articles, Reddit posts—but it all disappears into bookmarks you never revisit. No connections. No context. No way to rediscover what matters.

## The Solution

**Supememory** captures content from any source, automatically organizes it with AI, and visualizes the connections between your saved items as an interactive knowledge graph.

---

## Features

<table>
<tr>
<td width="50%">

### Universal Capture
Save from Twitter/X, YouTube, Reddit, articles, or upload files directly. One place for everything.

### AI Organization
Automatic tagging, topic detection, and semantic connections—no manual sorting required.

</td>
<td width="50%">

### Knowledge Graph
See how your content connects. Explore by topic, author, or platform in an interactive visualization.

### Search & Rediscover
Full-text search across all your content. Find that tweet you saved months ago in seconds.

</td>
</tr>
</table>

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| **Framework** | Next.js 15 (App Router) |
| **Database** | Convex (real-time, serverless) |
| **Auth** | Clerk |
| **UI** | Tailwind CSS + shadcn/ui |
| **Graph** | Cytoscape.js |
| **AI** | OpenAI Embeddings + GPT-4o-mini |
| **Runtime** | Bun |

---

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) v1.0+
- [Convex](https://convex.dev/) account
- [Clerk](https://clerk.com/) account
- [OpenAI](https://platform.openai.com/) API key

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/supememory.git
cd supememory

# Install dependencies
bun install

# Set up environment variables
cp apps/web/.env.example apps/web/.env.local
```

### Environment Variables

```env
# Convex
CONVEX_DEPLOYMENT=
NEXT_PUBLIC_CONVEX_URL=

# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=

# OpenAI
OPENAI_API_KEY=
```

### Development

```bash
# Start Convex dev server (in one terminal)
cd apps/web && bunx convex dev

# Start Next.js (in another terminal)
cd apps/web && bun dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Project Structure

```
supememory/
├── apps/
│   └── web/                  # Next.js application
│       ├── src/
│       │   ├── app/          # App router pages
│       │   ├── components/   # React components
│       │   ├── lib/          # Utilities & extractors
│       │   └── hooks/        # Custom hooks
│       └── convex/           # Database schema & functions
├── packages/
│   ├── shared/               # Shared types
│   └── ui/                   # Shared components
└── CLAUDE.md                 # AI assistant context
```

---

## Roadmap

- [x] Project setup & authentication
- [ ] Content CRUD & database schema
- [ ] URL content extraction (Twitter, YouTube, Reddit)
- [ ] AI-powered tagging & embeddings
- [ ] Knowledge graph visualization
- [ ] Analytics dashboard
- [ ] Browser extension
- [ ] Mobile app

---

## Contributing

Contributions are welcome! Please read the [contributing guidelines](CONTRIBUTING.md) first.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## Contributors

Special thanks to:
- [unemployed-techie](https://github.com/unemployed-techie)

---

## License

Distributed under the MIT License. See `LICENSE` for more information.

---

<div align="center">

**[Back to top](#supememory)**

</div>
