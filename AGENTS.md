# This is NOT the Next.js you know

This project runs Next.js 16.2.6. APIs, conventions and file structure may all
differ from your training data. Read the relevant guide in
`node_modules/next/dist/docs/` before writing framework code, and heed
deprecation notices.

It is also a **static export** (`output: "export"`) deployed to Cloudflare
Pages. There is no server at runtime: no ISR, no API routes, no server actions,
no middleware, and `next.config.ts` headers/redirects are not applied. See
`CLAUDE.md` section 1.
