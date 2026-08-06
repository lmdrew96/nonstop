# R2 Audio Storage — Manual Upload Flow (v1)

No upload UI yet (that's a possible v2 patch). For now, adding a clip means:

## 1. Upload the file to R2

Via the Cloudflare dashboard (R2 → your bucket → Upload), or the CLI:

```bash
wrangler r2 object put <bucket-name>/audio/your-clip.mp3 --file ./your-clip.mp3
```

## 2. Make sure the bucket has public access

R2 → bucket → Settings → Public Access → enable the `r2.dev` subdomain, or
attach a custom domain. Either way you end up with a public base URL like
`https://pub-xxxxxxxx.r2.dev`.

## 3. Set the base URL once

In `.env.local` (not committed):

```bash
NEXT_PUBLIC_R2_PUBLIC_BASE_URL=https://pub-xxxxxxxx.r2.dev
```

## 4. Add the clip to `data/clips.json`

`audioUrl` can be either a path relative to that base URL, or a full URL
(useful for one-off links outside the bucket):

```json
{
  "id": "your-clip-id",
  "label": "The line as it's said",
  "character": "Hamilton",
  "song": "My Shot",
  "audioUrl": "audio/your-clip.mp3",
  "tags": ["hype"]
}
```

Until `NEXT_PUBLIC_R2_PUBLIC_BASE_URL` is set, relative `audioUrl`s resolve
against `/public/audio` instead — that's how the 11 starter clips work today,
so there's nothing to migrate until you're ready to move to R2.
