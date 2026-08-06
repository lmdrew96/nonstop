# R2 Audio Storage — Manual Upload Flow (v1)

No upload UI yet (that's a possible v2 patch). For now, adding a clip means:

## 1. Upload the file to R2

Via the Cloudflare dashboard (R2 → your bucket → Upload), or the CLI. Upload
flat at the bucket root — no `audio/` folder:

```bash
wrangler r2 object put <bucket-name>/your-clip.mp3 --file ./your-clip.mp3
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

`audioUrl` can be a bare filename, or a full URL (useful for one-off links
outside the bucket):

```json
{
  "id": "your-clip-id",
  "label": "The line as it's said",
  "character": "Hamilton",
  "song": "My Shot",
  "audioUrl": "your-clip.mp3",
  "tags": ["hype"]
}
```

Bare filenames resolve against `NEXT_PUBLIC_R2_PUBLIC_BASE_URL` once it's set
(matching the flat R2 upload from step 1), and against `/public/audio`
otherwise — that's how the 11 starter clips work today. The existing
`"/audio/your-clip.mp3"`-style entries still work too; the `audio/` prefix is
stripped automatically when resolving against R2.
