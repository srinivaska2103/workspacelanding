# Freelance Workspace

Marketing website for Freelance Workspace, a Freelance Tech product. Built with Next.js App Router, React JSX, Tailwind CSS, Framer Motion, Lucide React and React Hook Form.

## Run locally

Use Node.js 20.9+.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm run build` for a production build and `npm start` to serve it.

## Configure for launch

Copy `.env.example` to `.env.local`. Set `SITE_URL` to the production origin for canonical metadata, robots and the sitemap. Set the login and signup URLs, public contact information and approved careers and policy page URLs before building. Without these URLs, the corresponding links show an availability message or route to contact.

Update `config/content.js` with approved product and testimonial copy. The six product previews use sample data. For each plan in `config/pricing.js`, map each confirmed feature title from `config/content.js` to `true` or `false` in `entitlements`. Unknown entitlements appear as “Ask sales.”

Set `SALES_INQUIRY_ENDPOINT` and `DEMO_INQUIRY_ENDPOINT` to HTTPS backend endpoints. For example, the sales endpoint accepts this JSON shape.

```json
{
  "type": "sales",
  "name": "Example Name",
  "business": "Example Business",
  "email": "name@example.com",
  "phone": "+91 12345 67890",
  "size": "1–10",
  "plan": "starter",
  "message": "Tell me about this plan."
}
```

The route sends `type: "demo"` to the demo endpoint. If configured, `INQUIRY_API_TOKEN` is sent as a server-side bearer token. The upstream service should return a 2xx response only after accepting the inquiry, and apply its own rate limits and spam controls. The built-in route validates inputs before forwarding them and shows an error when the service is unavailable. Restart or rebuild after configuration changes.
