# Project 08 · Odin Library

A browser bookshelf built for [The Odin Project’s Library assignment](https://www.theodinproject.com/lessons/node-path-javascript-library). Add a book, mark it as read or unread, or remove it. JavaScript keeps each book’s details in a list and uses that list to draw the cards, so the page shows what is on your shelf.

## Visual walkthrough

![Library shelf with two book cards and a New Book button](docs/screenshots/library-browser.png)

**How to read it.** The count tells you how many books are on the shelf. The buttons on each card apply to that book.

Click **New Book**. A valid entry adds a card, and an empty Author field keeps the dialog open. [Open the project walkthrough](https://github.com/Gregwrightbjj/Full_Stack/blob/main/PROJECT_CHEAT_SHEETS/odin-library.md)

## How it works

1. **New Book** opens an HTML dialog. The browser checks the required fields and the positive whole-number page count.
2. On submission, JavaScript reads the form values and calls the `Book` constructor. Each book gets a unique ID from `crypto.randomUUID()` and goes into the array.
3. The rendering code uses the array to build the cards. Each card carries its book’s ID, so clicking **Remove** or the read-status button acts on the right book even if two books share a title.
4. A shared prototype method flips the chosen book’s read status. The shelf redraws from the array so the card and the data stay in sync.

## Run locally

In WSL, from the folder that contains this project’s `index.html`, run the following command.

```bash
# Start a local server. Expect the terminal to report that it is serving
# on port 8000. The server gives the browser a localhost address so
# crypto.randomUUID() can give each book a unique ID.
python3 -m http.server 8000
```

Keep that terminal open and visit [localhost:8000](http://localhost:8000/). Press **Ctrl+C** in the terminal to stop the server. Refreshing resets the shelf to its sample books.

Expect the sample books and a **New Book** button. Click it, enter a title, author, and positive page count, and submit. You should see one new card. If you refresh and the new card disappears, the shelf has reset its in-memory list. In-memory means JavaScript holds the list for the current page session.

## Try two books with the same title

Add two books called **Dune**, one marked read and the other unread. Toggle the status of the unread copy. Only that card should change. Remove one copy and check that the other stays on the shelf. The ID identifies the book, so changing or removing it works even when its title matches another book.

| File | What it does |
| --- | --- |
| `index.html` | Holds the dialog, form, shelf, and reusable card template. |
| `script.js` | Creates book records, updates the array, and renders the shelf. |
| `style.css` | Styles the layout, card grid, and form. |
