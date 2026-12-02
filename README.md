# Pechuqui Laurata, portfolio site

Built with Vite + React. Everything you need to edit lives in the `content/` folder.
You never need to touch `src/`.

Every time a change is saved to the `main` branch on GitHub, the site rebuilds and
publishes itself in about two minutes. You can follow it in the **Actions** tab.

```
content/
  site.json        Name, bio, email, phone, Instagram, LinkedIn
  stories.json     Written stories
  videos.json      Videos
  resume.pdf       Your resume (the download button appears once this file exists)
  images/          Cover images for stories and videos
  photos/
    documentary/   One folder per project
    marketing/     One folder per project
```

## Headshot on the About page

Upload the photo to `content/images/`, for example `headshot.jpg`, then set
`"headshot": "headshot.jpg"` in `content/site.json`. A portrait (4:5) crop looks best.
While it is empty, a placeholder box is shown.

## Editing on github.com (no software needed)

- **Edit text:** open a `.json` file, click the pencil icon, edit, then **Commit changes**.
- **Add files:** open a folder, click **Add file → Upload files**, drag them in, then **Commit changes**.
- **Rename a file or folder:** open the file, click the pencil icon, and edit the name at the top.
  Typing `/` in the name moves it into a folder.

## Adding a written story

1. Upload the cover image to `content/images/`, for example `water-story.jpg`.
2. Add an entry to `content/stories.json`:

```json
{
  "title": "Headline of the story",
  "summary": "One or two sentences.",
  "outlet": "San Francisco Chronicle",
  "date": "2026-10-15",
  "url": "https://link-to-the-story",
  "cover": "water-story.jpg"
}
```

- Write the date as `YYYY-MM-DD`. Stories are sorted newest first automatically.
- Optional: `"with": "Name One and Name Two"` for co-bylines, and `"also": "Also published in …"`
  for republished stories.
- `"coverCredit": "Photo: Name"` adds a small credit line under the cover. Always credit
  photos that are not your own.
- Leave `cover` empty to show the outlet name in large type instead of a picture.
- Put a comma between entries, and no comma after the last one.

## Adding a video

```json
{
  "title": "Film title",
  "length": "12:40",
  "role": "Writer and director",
  "summary": "One or two sentences.",
  "url": "https://www.youtube.com/watch?v=VIDEO_ID",
  "cover": ""
}
```

- For YouTube links, leave `cover` empty: the thumbnail is fetched automatically.
- For Google Drive or Vimeo links, upload a still to `content/images/` and put its file name in `cover`.
- Videos appear in the order they are listed.

## Adding a photo project

1. Create a folder inside `content/photos/documentary/` or `content/photos/marketing/`.
   Start the name with a number to set its position: `03-night-market`.
2. Upload the photos. They are shown in file-name order, so name them
   `01.jpg`, `02.jpg`, `03.jpg`…
3. Optional: add `cover.jpg` to choose the cover. Otherwise the first photo is used.
4. Optional: add `info.json` for the title and text:

```json
{
  "title": "Night Market",
  "description": "One or two sentences about the project.",
  "place": "Oakland",
  "year": "2026"
}
```

Without `info.json`, the title comes from the folder name (`03-night-market` → "Night Market").

**Before uploading,** export photos at about 2400 px on the long edge, JPEG quality around 80
(each file roughly 0.5 MB). The site makes smaller versions automatically, but the originals
are stored in the repository, and GitHub works best when it stays under about 1 GB.

## If the site does not update

Open the **Actions** tab and click the failed run (red ×). The most common message is
"There is a formatting mistake in content/….json", usually a missing or extra comma.

## Setup (one time)

1. Create a GitHub repository and upload this whole folder (`node_modules` and `dist` are not needed).
2. In the repository, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push to `main`. The site will be at `https://USERNAME.github.io/REPO-NAME/`.

For a custom domain, add a file `public/CNAME` containing just the domain
(for example `pechuquilaurata.com`) and set the domain in **Settings → Pages**.

## Working on your computer (optional)

Requires Node.js 20 or newer.

```
npm install
npm run dev      # local preview at http://localhost:5173
npm run build    # production build in dist/
```
