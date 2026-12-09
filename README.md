# Deskline

A small task board for the Decode Labs full-stack internship. This folder is week 1: a responsive page built with HTML, CSS, and JavaScript. Nothing here talks to a server yet.

**Live site:** [https://abdullahzafar9.github.io/deskline/](https://abdullahzafar9.github.io/deskline/)

Open that link in a browser. No install and no local server are required.

## What this page does

- Lays out a header, board, method section, and footer that reflow from phone to desktop.
- Lets you add a task, move it between open, doing, and done, filter the list, and remove a card.
- Keeps tasks in this browser with `localStorage`. Clearing site data resets the three sample tasks.

## Open it

From this folder:

```bash
python -m http.server 5500
```

Then visit `http://localhost:5500`.

You can also open `index.html` directly. The page does not need a build step.

## Layout

| Width | What changes |
| --- | --- |
| Under 768px | One column. The menu sits behind the Menu button. |
| 768px and up | Navigation is inline. The form sits beside the list. |
| 1024px and up | Wider desk, same structure, more room in the side rail. |

## Screenshots

Captured from the live site.

### Phone

![Deskline on a phone](screenshots/deskline-phone.png)

### Tablet

![Deskline on a tablet](screenshots/deskline-tablet.png)

### Desktop

![Deskline on a desktop](screenshots/deskline-desktop.png)

## Files

- `index.html` — page structure
- `css/styles.css` — layout and visual design
- `js/app.js` — form, filters, and task state

Later weeks add an API, a database, and a live connection from this page to that API.
