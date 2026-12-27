# WEBTN Videos

![CI](https://github.com/webtn-dev/webtn-videos/actions/workflows/validate.yml/badge.svg?branch=main)

منصة فيديوهات ويب تونس، بواجهة عربية متجاوبة ومشغل عمودي، تعرض محتوى قناة WEBTN على YouTube.

**WEBTN Videos** is a lightweight, responsive Arabic video browser for the official WEBTN YouTube channel.

## Features

- Arabic right-to-left interface with responsive desktop and mobile layouts.
- Video discovery, search, categories, sorting, and a vertical viewing experience.
- Public JSON feed generated automatically from the channel uploads playlist.
- Local browser features such as saved videos and viewing preferences, where supported by the interface.
- No API key is shipped to the browser or stored in the repository.

## Architecture

```text
YouTube Data API
      |
      v
scripts/fetch-youtube.mjs
      |
      v
public/videos.json
      |
      v
index.html  +  public/index.html
```

The scheduled GitHub Actions workflow refreshes the public feed every six hours. It can also be started manually from **Actions → Update WEBTN videos → Run workflow**.

## Requirements

- Node.js 22 or newer for the feed generator.
- A YouTube Data API v3 key stored as a GitHub Actions repository secret.

### Configure the API key

1. Open **Settings → Secrets and variables → Actions**.
2. Create a repository secret named `YOUTUBE_API_KEY`.
3. Store the YouTube Data API v3 key as its value.
4. Do not place the key in HTML, JavaScript, JSON, commits, or issue reports.

The workflow uses the channel handle `@forumwebtn`. The handle can be changed through the `YOUTUBE_CHANNEL_HANDLE` environment variable.

## Local development

Run the feed generator from the repository root:

```bash
YOUTUBE_API_KEY=your_key YOUTUBE_CHANNEL_HANDLE=@forumwebtn node scripts/fetch-youtube.mjs
```

On Windows PowerShell:

```powershell
$env:YOUTUBE_API_KEY = "your_key"
$env:YOUTUBE_CHANNEL_HANDLE = "@forumwebtn"
node scripts/fetch-youtube.mjs
```

The command writes the generated feed to `public/videos.json`.

## Public feed

- JSON feed: [public/videos.json](./public/videos.json)
- Raw feed: https://raw.githubusercontent.com/webtn-dev/webtn-videos/main/public/videos.json
- YouTube channel: https://www.youtube.com/@forumwebtn

The feed contains metadata returned by YouTube. Video ownership and playback remain with their respective rights holders and YouTube.

## Validation

GitHub Actions runs the repository validation workflow on pushes and pull requests. It checks JavaScript syntax and verifies that the published JSON feed is valid JSON.

Run the same basic checks locally:

```bash
node --check scripts/fetch-youtube.mjs
node -e "JSON.parse(require('node:fs').readFileSync('public/videos.json', 'utf8'))"
```

## Rights and attribution

The WEBTN project code and interface are subject to the terms in [RIGHTS.md](./RIGHTS.md). YouTube videos, thumbnails, channel assets, and metadata may be subject to separate third-party rights and platform terms.

## Project

- Forum: https://webtn.ahlamontada.com/
- GitHub: https://github.com/webtn-dev/webtn-videos
- Maintainer attribution: **Mr Google**
