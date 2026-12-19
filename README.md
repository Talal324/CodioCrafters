# CodioCrafters Website

A responsive, multi-page agency website built with Next.js 15, React 19, TypeScript, Tailwind CSS and Framer Motion.

## Pages
- Home
- About
- Services
- Web Development
- UI/UX Design
- SaaS Development
- E-commerce
- Portfolio
- Concept Case Study
- Our Process
- Pricing & Packages
- Get a Quote
- FAQ
- Privacy Policy (legal placeholder)
- Terms of Use (legal placeholder)
- Custom 404

Supporting routes can be added for FAQ, Privacy Policy, Terms and custom 404 as the business/legal copy is finalized.

## Run locally
1. Install Node.js 20.9+.
2. Run `npm install`.
3. Run `npm run dev` and open http://localhost:3000.
4. Run `npm run build` before deployment.

## Deploy to Vercel
Import this folder/repository into Vercel. Framework preset: Next.js. No environment variables are required for the current static implementation.

## Important launch notes
- Replace `hello@codiocrafters.com` with the team's confirmed inbox if different.
- The quote form currently opens the visitor's default email application using a prefilled `mailto:` draft. It does not save leads to a database. Connect a secure form endpoint/CRM before relying on it for production lead capture.
- Portfolio entries are explicitly marked self-initiated concepts. Do not present them as commissioned client projects.
- Pricing page intentionally avoids fabricated prices; estimates should be supplied after discovery.
- Update metadata domain if the final domain differs from `codiocrafters.com`.
- This package is source code, not a deployed live website. Test with real content, domain, analytics, privacy/legal copy and production form integration before launch.
