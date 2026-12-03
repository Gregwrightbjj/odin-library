# Odin Library

A browser bookshelf built for The Odin Project’s JavaScript course. Add a book,
mark it as read or unread, or remove it from the shelf.

## How it works

A Book constructor creates each record. The books live in an array, and each
record gets a unique ID so the matching card can update or remove it.
A shared prototype method changes a book’s read status. The page re-renders
from the array after each change.

## Run locally

From the repository folder, run `python3 -m http.server 8000` and open
`http://localhost:8000/`. Refreshing resets the shelf to its sample books.