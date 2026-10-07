# Deploy Portfolio and submit it to Google

The GitHub source repository is private. The deployed portfolio must be publicly accessible for recruiters and search engines. No deployment has been performed. Ranking first for a name or a professional domain cannot be promised.

## 1. Import the private repository into Vercel

1. Open https://vercel.com and sign in with your GitHub account `rxp017`.
2. Use your personal workspace for this personal portfolio. Choose Add New > Project.
3. If asked to install/configure Vercel's GitHub integration, select only the `Portfolio` repository. Then import `rxp017/Portfolio`.
4. Choose an available project name; the dashboard shows the actual production URL. Do not assume a suggested name is available.
5. Check these settings (most are already configured):

| Setting | Value |
| --- | --- |
| Framework | Vite |
| Root directory | Repository root, `./` |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Output directory | `dist` |
| Node.js | `24.x` |
| Production branch | `main` |

6. Leave environment variables empty for the initial deployment when Vercel's system environment variables are enabled. Click Deploy. This build uses Vercel's production domain for SEO. If the build says it needs a public origin, enable system environment variables or set `SITE_URL` to the production HTTPS domain shown by Vercel and redeploy.
7. When it says Ready, open the production URL. Copy that URL, not a temporary preview URL.

## 2. Set the final public address

The generated `vercel.app` address works. A custom domain is optional.

For an owned custom domain: open Project > Settings > Domains, add it, and copy the exact DNS records Vercel displays into the DNS settings at your domain provider. Wait for Vercel to confirm the domain. If adding both apex and `www`, choose one main address and redirect the other using the dashboard. Domain registration is a separate purchase; availability has not been checked.

In Project > Settings > Environment Variables, add `SITE_URL`, select Production, and set the value to your final origin, such as `https://your-real-domain.com` or your actual `https://your-project.vercel.app`. Include HTTPS. Do not include a page path or `#work`. Save, then open Deployments > latest production deployment > Redeploy. Changing an environment variable does not change an already-built site.

The GitHub repository stays private. Check the production URL in an incognito window: a visitor must see the portfolio without a Vercel/GitHub login. Keep preview deployments protected if desired; do not require authentication on the public production domain.

## 3. Verify ownership in Google Search Console

1. Open https://search.google.com/search-console and sign in to Google.
2. Add a property. Select URL prefix and paste your exact final HTTPS address, including the trailing `/`.
3. In the verification options select HTML tag. Google provides a tag like `<meta name="google-site-verification" content="YOUR_TOKEN">`.
4. Copy only the value inside `content="..."`. Do not copy the whole tag.
5. Add `GOOGLE_SITE_VERIFICATION` in Vercel > Project > Settings > Environment Variables, select Production, and paste that value. Save and redeploy.
6. Return to Search Console and click Verify. Keep the verification variable afterward.

For a custom domain you can alternatively choose Domain property and add Google's TXT record in your domain DNS. The URL-prefix method above also works with the generated Vercel address.

## 4. Submit the sitemap and important pages

1. Visit `https://YOUR_FINAL_HOST/sitemap.xml`: it should list the homepage and ten case-study URLs, using your final hostname.
2. Visit `/robots.txt`: production should allow crawling and reference that sitemap.
3. In Search Console > Sitemaps, submit `sitemap.xml`.
4. In URL Inspection, paste your homepage URL, choose Test live URL, and request indexing if eligible. Do the same for important project pages using the links in the sitemap.
5. Use Search Console's Page indexing and Performance reports to see actual indexing and search impressions. A submitted sitemap or accepted request is not proof that Google indexed or ranked a page. Crawling can take days or weeks, and rankings can take longer.

## 5. Help recruiters discover relevant work

Add the same final portfolio address to your GitHub profile website, LinkedIn contact information/Featured section, and resume. Use your full name consistently: Danda Rajashekar Reddy. Keep project descriptions, source links, screenshots, and completion boundaries accurate. Add real project outcomes when measured; do not invent metrics or keyword-stuff descriptions.

The portfolio already connects your name with machine learning, cybersecurity, full-stack development, Python, React, FastAPI, and Power BI. Specific queries such as your name plus cybersecurity are a more realistic starting goal than ranking first for broad terms such as AI engineer. This is a strategy, not a ranking guarantee.

## Later updates

Edit source files, run `npm run build`, then commit and push to `main`; Vercel's connected repository can trigger a new deployment. `src/content.ts` controls projects and descriptions. Never upload `dist`, `node_modules`, actual `.env` files, or credentials to GitHub. Certificate files are intentionally included because they are displayed publicly when the portfolio is deployed.

## Official instructions

- [Vercel and GitHub](https://vercel.com/docs/git/vercel-for-github)
- [Vite on Vercel](https://vercel.com/docs/frameworks/frontend/vite)
- [Vercel domains](https://vercel.com/docs/domains/working-with-domains/add-a-domain)
- [Vercel system environment variables](https://vercel.com/docs/environment-variables/system-environment-variables)
- [Google ownership verification](https://support.google.com/webmasters/answer/9008080)
- [Request Google recrawling](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)
- [Google SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
