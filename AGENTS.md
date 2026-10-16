<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Rules
- Exhibition calls are admin-managed database rows; public home loaders read only published calls through a publishable server client, while admin writes and private image uploads are role-guarded by RLS. Calls are separate from jury selections; submissions store the selected call ID to preserve exhibition attribution.
- Submission price is computed by DB trigger from artwork count (`submission_price_cents`), mirrored in `src/lib/pricing.ts`; never trust client amounts.
- Artwork images live in a private bucket; public access is granted by storage RLS only for accepted artworks, read via signed URLs.
- Admin = row in `user_roles`; the first signed-up user is auto-made admin by trigger.
- Imported editorial artist content is separate from competition submissions; shared typed artist features feed the home preview and accessible artwork lightbox so imported content never becomes a paid entry.
- Home section titles and labels share global typography classes, with an inverse label variant for dark photo sections, to keep formatting consistent.
- The home route owns its header inside the opening chapter; shared chapter styles use viewport minimum heights and allow overflow growth so section groups stay cohesive without clipping content.
- The home gallery-photo opening precedes a separate category discovery chapter; use accepted exhibition or approved portfolio work before clearly identified illustrative category previews, never treating previews as submitted artwork.
- Shared typed navigation definitions feed the header and footer; account actions remain in one signed-in dropdown to keep the main menu compact.
- The home editorial slideshow uses the shared artist works, advances only while visible, supports pause/manual navigation, and starts paused for reduced-motion preferences.
- Artist portfolios (artist_profiles + portfolio_works) are separate from paid competition entries; only admins can change portfolio status (trigger-guarded), and public visibility requires approval — IAS stays juried.
- Artwork category options live in src/lib/art-categories.ts and feed both forms and gallery filters so search criteria always match form fields.
- Membership price mappings live in a browser-safe catalogue; Stripe subscriptions are reconciled through verified webhooks and authenticated functions, with every read scoped by payment environment.
- Database triggers enforce portfolio and gallery limits; subscription writes are privileged only, and payment never changes jury status.
- Shared collector galleries expose only titles, statements and public artwork identifiers through a narrow token-based read function; private collector notes and acquisition records never leave owner-scoped reads.
- Personal member services use an owner-readable request queue with admin-only fulfilment so paid services can be arranged without an email dependency.
