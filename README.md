# Project 08 · Odin Library

A browser bookshelf built for [The Odin Project’s Library assignment](https://www.theodinproject.com/lessons/node-path-javascript-library). Add a book, mark it as read or unread, or remove it. JavaScript keeps each book’s details in a list and uses that list to draw the cards, so the page shows what is on your shelf.

## Visual walkthrough

![Library shelf with two book cards and a New Book button](docs/screenshots/library-browser.png)

**How to read it.** The count tells you how many books are on the shelf. The buttons on each card apply to that book.

Click **New Book**. A valid entry adds a card, and an empty Author field keeps the dialog open. [Open the project walkthrough](https://github.com/Gregwrightbjj/Full_Stack/blob/main/PROJECT_CHEAT_SHEETS/odin-library.md)

## How it works

1. **New Book** opens an HTML dialog. When you submit, JavaScript supplies messages for empty fields and asks the browser to check the form, including the positive whole-number page count.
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

**What these commands do.** Python serves the files in the current folder on localhost port 8000 while the terminal process runs.

Keep that terminal open and visit [localhost:8000](http://localhost:8000/). Press **Ctrl+C** in the terminal to stop the server. Refreshing resets the shelf to its sample books.

Expect the sample books and a **New Book** button. Click it, enter a title, author, and positive page count, and submit. You should see one new card. If you refresh and the new card disappears, the shelf has reset its in-memory list. In-memory means JavaScript holds the list for the current page session.

## Try the empty Author field

Enter **Dune** for Title and **412** for Pages. Leave **Author** blank and click **Add Book**.

| Before the update · Chrome chooses the message | After the update · Library’s JavaScript chooses the message |
| --- | --- |
| ![Empty Author field focused with the message Please fill out this field.](docs/screenshots/library-author-before.png) | ![Same Author field focused with the message Enter an author name.](docs/screenshots/library-author-after.png) |

**How to read it.** Both captures use **Dune** for Title, **412** for Pages, and a blank **Author**. Look directly below Author. Chrome draws the popup in both versions. On the left, the HTML `required` rule makes Chrome choose its standard words. On the right, JavaScript supplies words that name the missing field. The dialog stays open in both captures so you can finish the book.

On the current version, look for **Enter an author name.** Then enter **Frank Herbert** and click **Add Book** again. The dialog closes and one new Dune card appears.

## Try two books with the same title

Add two books called **Dune**, one marked read and the other unread. Toggle the status of the unread copy. Only that card should change. Remove one copy and check that the other stays on the shelf. The ID identifies the book, so changing or removing it works even when its title matches another book.

| File | What it does |
| --- | --- |
| `index.html` | Holds the dialog, form, shelf, and reusable card template. |
| `script.js` | Creates book records, updates the array, and renders the shelf. |
| `style.css` | Styles the layout, card grid, and form. |

**What you just did.** You showed that the Library tells books apart by ID. Removing one of two books with the same title leaves the other card in place. That’s why each book gets a separate ID when you add it.

**Follow one example.** Submit **Dune** with **412** pages and a blank Author. JavaScript finds the missing value and gives the browser the words **Enter an author name.** The browser draws the popup. The handler stops before adding a book, so the number of cards stays the same. Fill Author and submit again to see the shelf count increase by one.

## If you get stuck

| What you see | What it means | What to check first |
| --- | --- | --- |
| A blank Author still says **Please fill out this field.** | Chrome may be using the browser's original submit behavior. | In **Elements**, check that `#book-form` has `novalidate`. Then confirm the current `script.js` has the custom submit handler. |
| Author is filled, but Pages is `0` and the dialog stays open. | The page count failed the minimum rule. | Look at the **Pages** field and check that it has `min="1"`. Try `412` to confirm the rest of the form can pass. |

**How to read it.** Keep the title and page count the same while testing one field at a time. Watch the Author box and the shelf count.

## What you just did

You separated book records from the cards that show them. Two books can both be called **Dune**, but each has its own ID, so removing one leaves the other. Submitting with Author blank leaves the shelf count alone and shows the custom message you gave the form.
