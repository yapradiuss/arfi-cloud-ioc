# MPSepang Dashboard - Next.js + shadcn/ui

A modern dashboard built with the latest Next.js and shadcn/ui components.

## 🚀 Tech Stack

- **Next.js** 16.1.6 - The React Framework (aligned with Vercel)
- **React** 19.2.0 - Latest React version
- **Node.js** 20+ (project uses Node 24 via `.nvmrc`; Vercel defaults to Node 24)
- **Tailwind CSS** 4.0 - Utility-first CSS framework
- **shadcn/ui** - Beautiful, accessible component library
- **TypeScript** - Type-safe development
- **Lucide React** - Icon library

## 📦 Installed Components

All shadcn/ui components are installed and ready to use:

### Form Components
- Button
- Input
- Textarea
- Label
- Select
- Checkbox
- Radio Group
- Switch
- Slider
- Form (with react-hook-form integration)
- Calendar

### Layout Components
- Card
- Separator
- Tabs
- Accordion
- Sheet
- Scroll Area

### Navigation Components
- Breadcrumb
- Navigation Menu
- Dropdown Menu
- Context Menu
- Menubar
- Pagination

### Feedback Components
- Alert
- Badge
- Avatar
- Tooltip
- Progress
- Skeleton
- Sonner (Toast notifications)

### Overlay Components
- Dialog
- Popover
- Command

### Data Display
- Table

## 🛠️ Getting Started

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the demo page.

### Build for Production

```bash
npm run build
npm start
```

### Deploy to Vercel

1. Push the repo to GitHub and import the project in [Vercel](https://vercel.com). Vercel uses **Node.js 24** by default (this repo has `.nvmrc` set to `24`). For CLI deploys, [Vercel CLI](https://vercel.com/docs/cli) v50.x+ (e.g. `npm i -g vercel@50.9.6`) adds the `vercel api` command and improved AI agent integration.
2. **Environment variables** (in Vercel → Settings → Environment Variables):
   - `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` – required for IOC map and Live Traffic Map.
   - `NEXT_PUBLIC_API_URL` – optional; leave unset to use **dummy data** for widgets and map layers. Set to your backend URL (e.g. `https://api.yourdomain.com`) to use real APIs.
   - Optional: `NEXT_PUBLIC_USE_WIDGET_DUMMY_DATA=false` and `NEXT_PUBLIC_USE_MAP_DUMMY_DATA=false` when using a real backend.
3. The app is tuned for Vercel: rewrites to the backend run only when `NEXT_PUBLIC_API_URL` is set and not localhost, so it runs with dummy data by default.

### Linting

```bash
npm run lint
```

## 📁 Project Structure

```
├── src/
│   ├── app/
│   │   ├── layout.tsx       # Root layout
│   │   ├── page.tsx         # Home page (component demo)
│   │   └── globals.css      # Global styles with CSS variables
│   ├── components/
│   │   └── ui/              # shadcn/ui components (34 components)
│   └── lib/
│       └── utils.ts         # Utility functions
├── components.json          # shadcn/ui configuration
├── tailwind.config.ts       # Tailwind CSS configuration
└── tsconfig.json           # TypeScript configuration
```

## 🎨 Customization

### Theme Configuration

The project uses CSS variables for theming. Edit `src/app/globals.css` to customize:

- Colors
- Border radius
- Font family
- Spacing

### Adding More Components

```bash
npx shadcn@latest add [component-name]
```

Example:
```bash
npx shadcn@latest add collapsible
```

### Component Aliases

Components can be imported using the `@/` alias:

```tsx
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
```

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [shadcn/ui Documentation](https://ui.shadcn.com)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Radix UI Primitives](https://www.radix-ui.com)

## 🎯 Features

- ✅ Server Components by default
- ✅ App Router
- ✅ TypeScript configured
- ✅ Tailwind CSS v4
- ✅ ESLint configured
- ✅ Beautiful UI components
- ✅ Accessible components (ARIA compliant)
- ✅ Dark mode ready
- ✅ Form validation with Zod
- ✅ Responsive design

## 📝 Notes

- Uses the "New York" style for shadcn/ui components
- CSS variables enabled for easy theming
- Lucide React for icons
- React Hook Form for form handling
- Sonner for toast notifications (replaces deprecated toast component)

## 🔧 Configuration Files

- `components.json` - shadcn/ui configuration
- `tailwind.config.ts` - Tailwind CSS configuration  
- `tsconfig.json` - TypeScript configuration
- `package.json` - Dependencies and scripts

## 🚦 Getting Help

If you need to add more components, run:

```bash
npx shadcn@latest add
```

Then select from the interactive list of available components.

---

Built with ❤️ using Next.js and shadcn/ui
