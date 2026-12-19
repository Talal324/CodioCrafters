# CodioCrafters — deployment-ready Next.js project

## Project structure
This archive is arranged with `app/`, `components/`, and `lib/` at the repository root. Do not upload the files inside a nested wrapper folder and do not flatten these directories.

## Deploy to Vercel
1. Extract this ZIP on your computer.
2. Create a GitHub repository (or clean the existing repository) and upload the **contents** of this extracted folder so `app/`, `components/`, `lib/`, `package.json`, and `next.config.ts` appear directly at the repository root.
3. In Vercel, import that GitHub repository.
4. Framework Preset: Next.js. Root Directory: `./` (repository root). Build Command: `npm run build`. Install Command: `npm install`. Output Directory: leave default/blank.
5. Deploy.

## Local validation
Run `npm install`, then `npm run build`. The project uses Next.js 15, React 19, TypeScript, Tailwind CSS, Framer Motion, and Lucide React.

## Before public launch
- Replace `hello@codiocrafters.com` in `components/QuoteForm.tsx` with a monitored business email if different.
- Replace `https://codiocrafters.com` in `app/layout.tsx` with the final production domain when configured.
- The enquiry form opens the visitor's email application; it does not store enquiries in a database.
- Review Privacy and Terms content for your actual business and jurisdiction.
