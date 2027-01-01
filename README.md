# CommentOrComplaint

Universal complaint intake form with a 0-byte backend.

Live at https://commentorcomplaint.com

## Architecture

```
browser ──> (nothing)
```

## Run locally

Open `index.html`.

## Deploy

Any static host. The included `worker.js` and `wrangler.jsonc` deploy it as a Cloudflare Worker with static assets (`npx wrangler deploy`); the worker only redirects `www`.

## Contributing

Issues are welcome and will be handled with the usual care.

## License

MIT
