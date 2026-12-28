# Alens Studio — Portfolio guide

The three cards on the homepage now navigate in the same tab to `photography.html`, `videography.html`, and `events.html`. HD Live Streams is unchanged.

## Add your photos

1. In the repository, upload your own photos into `images/photography/`, `images/baptism/` or `images/events/`.
2. Edit the matching HTML file.
3. Find **ADD YOUR PHOTO HERE** (demo cards) or **ADD MORE PHOTOS HERE** (copyable example).
4. For every photo card, change both the anchor `href` and image `src` to your photo file. Update the alt text and caption. Remove the demo caption when your photo replaces it.
5. To add more cards, copy the example figure and remove its enclosing HTML comment markers.
6. Find **ADD YOUR COVER PHOTO HERE** to replace the large banner image.

## Add your videos

1. Edit `videography.html` (baptism photography and films) or `events.html` (event highlights).
2. Find **ADD YOUR YOUTUBE VIDEO HERE**. Copy the example card, remove the enclosing comment markers, and replace `YOUR_VIDEO_ID` with the YouTube ID, not the full watch URL. For a Shorts link, use the ID after `/shorts/`.
3. Alternatively, for a small MP4, upload it to the appropriate `videos/` folder and use **ADD YOUR MP4 VIDEO HERE**. Update the source path and title. For larger files, prefer YouTube.
4. Remove the “More videos coming soon” sentence after adding real work.
5. Commit the changes.

All file names and paths are case-sensitive on GitHub Pages. Use your own media or media you have permission to publish. Demo photos reuse the existing site's stock imagery; they are not represented as Alens Studio's actual work. The wedding film remains on the homepage; the baptism page contains its own film followed by the photo gallery.
