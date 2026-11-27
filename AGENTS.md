# Setup notes

## Run it

```
docker compose -f docker-compose.base44.yml up -d
```

One service (`web`) runs the Vite dev server on container port 5173, published on host
port 3000. Source is bind-mounted at `/app`; `node_modules` lives in the named volume
`node_modules`, installed on container start from `package.json` whenever it is newer
than the installed tree.

## Things that are easy to break

- **All copy and dates live in `src/data/wedding.js`.** Names, date, venue, manifesto,
  the four story chapters, the itinerary rows and the closing quote are read from there.
- **Fonts are self-hosted** (`public/fonts` + `src/styles/fonts.css`, generated from
  Google Fonts). Do not add a `fonts.googleapis.com` link back; the sandbox does not
  need the network at runtime.
- **Photography lives in `public/images`** (Unsplash, downloaded at build time of this
  site). Replace the files, keeping the same names, to change the imagery. The `.photo`
  and `.photo--bw` classes carry the film treatment.
- **The Story section pins itself.** `Story.jsx` measures the horizontal track and sets
  the section height in px so one pixel of vertical scroll equals one pixel of horizontal
  travel. Do not give `.story` a fixed height in CSS; it is overwritten on purpose.
  Below 900px the same markup becomes a native swipe carousel (transform disabled).
- **`vite.config.js` only widens `allowedHosts` when `BASE44_PREVIEW_MODE === "1"`.**
  That is what lets the preview proxy reach the dev server; with the flag unset the
  config is the plain default. `hmr.clientPort` is 443 for the same reason.
- **RSVP has no backend.** Replies are stored in `localStorage` and the confirmation
  offers a pre-filled `mailto:` so the guest can send it to the couple. If a real
  inbox or spreadsheet is wanted, add a form endpoint and post from `RsvpModal.jsx`.

## Verifying

- `curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/` → `200`.
- `docker compose -f docker-compose.base44.yml exec -T web npm run build` → clean build.
- The page has no login; everything is reachable anonymously.
