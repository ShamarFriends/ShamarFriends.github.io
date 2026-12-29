# Portfolio

## Run it on your computer

    npm install
    npm run dev

## Add a post

Create a file in `src/content/projects/`, for example `robot-arm.md`:

    ---
    title: "Robot arm"
    summary: "One sentence about it."
    date: 2027-01-15
    category: projects   # projects, cad or homelab
    tools: ["Fusion", "Arduino"]
    cover: ./robot-arm.jpg        # optional, put the photo beside this file
    model: /models/robot-arm.glb  # optional, put the file in public/models
    draft: false                  # true hides the post
    ---

    Write here.

To add your text to a post, open its file in `src/content/projects/` and write below the marked line. An optional `summary:` line shows under the title.

Your name and tagline are in `src/lib/site.js`. The About page is `src/pages/about.astro`.

## Before you publish a post

Leave out passwords, API keys, public IP addresses and anything from work or school
that you are not allowed to share. Photos can carry your location, so strip it first.
