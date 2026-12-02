<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- The site is one config-driven page: all copy, numbers and media paths live in `src/bubu/config.ts` (Spanish); markup in `src/routes/index.tsx`; behaviour is imperative in `src/bubu/runtime.ts` (`startBubu()` returns a cleanup), with the mini-games in `src/bubu/games.ts` and music/sound effects in `src/bubu/audio.ts`. Why: the user edits one file, and the vanilla-JS behaviour stays intact; the home component must stay free of state so React never re-renders DOM the runtime mutates.
- `src/bubu/bubu.css` is the page stylesheet (design tokens as CSS variables at the top), linked only from the home route's `head()` via a `?url` import, not through Tailwind. Why: its global selectors must not leak into other routes.
- No external network calls: fonts are self-hosted `@fontsource-variable/*` packages imported in `src/styles.css`. Why: the page must work without third parties.
- User media is loaded by fixed file name from `public/fotos`, `public/personajes` and `public/musica`, and every missing file must render a labeled placeholder. Media uploaded in chat goes in as Lovable asset pointers with their URLs set in `src/bubu/config.ts`. Why: the user drops files in himself, and binaries uploaded here stay out of the repository.
- Games run on a fixed 60 Hz step and only while visible; sound effects play only after a user gesture and scale with the volume slider. Why: same speed on every screen, and no unexpected sound.
- `html.calm` (button or prefers-reduced-motion) must disable every animation added later. Why: one switch for reduced motion.
