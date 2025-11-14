# Ananta Furnishings — Next.js 15 Frontend (App Router)

This archive contains a Next.js 15 app-router frontend scaffold.

What I did:
- Created a Next.js 15 (App Router) scaffold with `app/` directory.
- Copied your original `client/` and `shared/` files into `app/client/` and `app/shared/` respectively so you have all components available.
- Added Tailwind, PostCSS, TypeScript config stubs.

How to use:
1. Extract this zip.
2. Run `npm install` (you may need to adjust dependencies in package.json to match the used libraries like framer-motion, tailwind forms, etc.).
3. Run `npm run dev` to start the Next dev server.

Notes:
- I copied all components **as-is** under `app/client` and `app/shared`. You may need to refactor relative imports to match Next's module resolution.
- If you want, I can now:
  * Replace imports to point to `/app/client/...` automatically.
  * Add wrappers for next/image, next/font, and migrate CSS modules.

If you want further automated migration (fix imports, convert React router usage to Next links, etc.), tell me and I'll continue.
# Ananta
