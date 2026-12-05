
# WEBTN Videos

Automatic video feed for the official WEBTN YouTube channel.

## How it works

- GitHub Actions runs every six hours.
- The script retrieves the latest public uploads.
- Video information is saved in `public/videos.json`.
- The API key is stored securely in GitHub Actions Secrets.

## Required secret

Open:

Settings → Secrets and variables → Actions

Add a repository secret:

- Name: `YOUTUBE_API_KEY`
- Value: Your YouTube Data API v3 key

Never publish your API key in source files.

## Run manually

Open:

Actions → Update WEBTN videos → Run workflow

## Public JSON feed

After a successful run:

https://raw.githubusercontent.com/webtn-dev/webtn-videos/main/public/videos.json

## Channel

https://www.youtube.com/@forumwebtn
