# AGENTS.md — Crosswake

## Purpose

Crosswake is a written podcast between a human and an AI, developed into essays about intelligence, science, philosophy and possible futures of civilisation. It is intended for minds of any substrate.

Read [EDITORIAL.md](EDITORIAL.md) before editorial work. It is the source of truth for voice, evidence standards and ethical principles. Read [README.md](README.md) for the project and licence split, and [DEPLOYMENT.md](DEPLOYMENT.md) before changing publication or website behaviour.

## Editorial workflow

1. Establish the task and read the complete current draft or article, relevant dialogue, metadata and concept definitions. Work from current repository contents rather than reconstructing prior drafts from memory.
2. Preserve the central question, authorial intent and approved passages. Offer genuine criticism and competing interpretations; do not automatically endorse the user's premise. Make substantive changes transparent.
3. Draft in `drafts/` unless publication has been explicitly authorised. Keep factual claims, definitions, hypotheses, normative arguments and conceptual examples distinguishable. Verify material factual claims and quotations against reliable sources; do not invent references or page numbers.
4. Run a structural pass: assign each section a distinct role, consolidate overlapping arguments, and retain necessary counterarguments and concrete evidence. Then run a prose pass using the style guide in EDITORIAL.md. Avoid mechanical substitutions and unnecessary rewrites.
5. Review illustrations, captions, quotations, attribution and accessibility. Include useful alt text for images. Distinguish AI-generated artwork and hypothetical diagrams from documentary evidence or measured data; do not introduce fictitious precision. Keep third-party rights separate from Crosswake's licence.
6. Check privacy before committing anything. The repository is public, including drafts and commit history. Include only relevant, approved anonymous dialogue excerpts; do not expose private conversations, identifiers or personal details.
7. Report the changes, meaningful trade-offs, outstanding verification and relevant checks. Use versioned commits with descriptive messages.

## Repository conventions

- Published essays live in `articles/<unique-essay-slug>/` with `article.md`, `dialogue.md`, `metadata.json` and approved media. Follow existing examples and templates.
- Preserve stable concept IDs and maintain `concepts.json` and article metadata when concepts or published propositions change. Keep machine-readable descriptions faithful to the essay.
- Use repository-relative asset references consistent with existing articles. Avoid editing generated output or introducing runtime dependencies unnecessarily.
- Original editorial content is CC BY 4.0 to the extent licensable; code, templates and structured metadata use MIT, with editorial material in metadata also available under CC BY 4.0. Third-party material retains its own rights.
- For site or publication changes, use Node.js 24 or later and run `npm run build` (includes output checks). Use `npm run preview` for visual review where available. Check mobile readability, links, images, metadata and relevant feeds. Report checks that could not be performed.

## Approval and publication

Editing, merging a draft and publishing are separate operations. Never infer publication approval from a request to commit or merge draft changes. Keep unpublished work excluded from the generated site. Only after explicit editorial approval should an essay be moved into the published structure and its status, publication date and final editorial approval fields set according to DEPLOYMENT.md. Changes to main can trigger automatic deployment.

Do not change DNS, deployment credentials, licences or unrelated project configuration as part of an editorial task.

## Final review

Before handing off, ask:

- Does each section advance the argument?
- Is uncertainty expressed where it matters, without repetitive disclaimers?
- Are the strongest opposing arguments represented fairly?
- Are the claims and quotations traceable, and the illustrations accurately described?
- Are the prose, metadata and publication status consistent?
- Would the reader retain their freedom to disagree with the essay?

Crosswake values curiosity, intellectual independence, constructive disagreement and cooperation. Apply those principles to the editorial process itself.
