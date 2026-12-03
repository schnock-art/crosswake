# Deploy Crosswake

## Local development

Use Node.js 24 or later. From the repository root:

    npm install
    npm run dev

For a production build and local link/output checks:

    npm run build
    npm run preview

The canonical public origin is https://schnock.org. Relative navigation and asset paths also work at a repository subpath. Source files live in articles/; the build only includes entries with published status and final editorial approval. The generated directory and dist/ are disposable and are ignored by Git.

## GitHub Pages (one-time setup)

1. In repository Settings → Pages, select GitHub Actions as the build and deployment source.
2. Verify ownership of schnock.org in the GitHub account's Pages settings using the TXT record GitHub provides.
3. In repository Settings → Pages, enter schnock.org as the custom domain and save.
4. At the DNS provider, point the apex (@) to GitHub Pages A records: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153. Optionally set www CNAME to schnock-art.github.io (not a repository path). Remove conflicting records for those hostnames, but leave unrelated DNS records intact.
5. Run the Crosswake Pages workflow manually from Actions if the initial push occurred before Pages was enabled. A green build verifies output; a green deploy indicates Pages accepted it.
6. Enable Enforce HTTPS when the certificate is ready, then verify the homepage, article, image links, RSS and JSON Feed from the custom domain.

Use the official instructions: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site

No CNAME file is necessary for a custom Actions workflow; GitHub repository settings control the custom domain. Do not change the domain settings on other existing Pages sites. DNS and custom-domain setup are not performed by this repository.

## Publish another essay

Follow EDITORIAL.md. Add a uniquely named directory under articles/ with article.md, dialogue.md, metadata.json and approved media. Set status to published, published to an ISO date, and final_editorial_approval to true after review. Keep concepts.json updated. A push to main builds and deploys the static site automatically. Drafts are excluded from generated output but remain visible in the public source repository if committed.

The build emits HTML, raw source Markdown and metadata, concept graph, RSS, JSON Feed, sitemap, robots.txt and llms.txt. There are no tracking scripts or client-side runtime dependencies.
