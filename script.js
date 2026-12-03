// This array is the source of truth. The cards are a view of these objects.
const myLibrary = [];

function Book(title, author, pages, read) {
    if (!new.target) {
        throw new Error("Use new Book(...) to create a book.");
    }

    // Give each book an ID once. Two books can have the same title,
    // and their array positions can change when one is removed.
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}

// Store this method once on the prototype so all books can use it.
// When called as book.toggleRead(), this means that particular book.
Book.prototype.toggleRead = function () {
    this.read = !this.read;
};

// Creating a Book and adding it to the library are separate jobs.
function addBookToLibrary(title, author, pages, read) {
    const book = new Book(title, author, pages, read);
    myLibrary.push(book);
}

const shelf = document.querySelector("#shelf");
const cardTemplate = document.querySelector("#book-card");
const bookCount = document.querySelector("#book-count");
const emptyMessage = document.querySelector("#empty-message");
const newBookButton = document.querySelector("#new-book");
const dialog = document.querySelector("#book-dialog");
const form = document.querySelector("#book-form");
const cancelButton = document.querySelector("#cancel-book");

function renderLibrary() {
    // Clear the old cards. Rebuild them from the array so what the user
    // sees always reflects which books are currently in the library.
    shelf.replaceChildren();

    for (const book of myLibrary) {
        const card = cardTemplate.content.firstElementChild.cloneNode(true);

        // dataset.id sets a data-id attribute on this card.
        // Later, it lets a button find the matching object in the array.
        card.dataset.id = book.id;

        // textContent shows the typed values as plain text.
        card.querySelector("[data-title]").textContent = book.title;
        card.querySelector("[data-author]").textContent = `By ${book.author}`;
        card.querySelector("[data-pages]").textContent = `${book.pages} pages`;
        card.querySelector("[data-status]").textContent =
            book.read ? "Read" : "Not read yet";

        const toggleButton = card.querySelector('[data-action="toggle"]');
        toggleButton.textContent = book.read ? "Mark as unread" : "Mark as read";

        shelf.append(card);
    }

    const count = myLibrary.length;
    bookCount.textContent = `${count} ${count === 1 ? "book" : "books"}`;
    emptyMessage.hidden = count > 0;
}

newBookButton.addEventListener("click", () => {
    // Open the form as a modal. The title field gets focus via autofocus.
    dialog.showModal();
});

cancelButton.addEventListener("click", () => {
    dialog.close();
});

form.addEventListener("submit", (event) => {
    // The browser has checked required fields and page limits.
    // Prevent a normal form submission so the page stays open.
    event.preventDefault();

    const data = new FormData(form);

    addBookToLibrary(
        data.get("title").trim(),
        data.get("author").trim(),
        Number(data.get("pages")), // Form data comes in as text.
        data.has("read")           // Checked means present. Unchecked means absent.
    );

    renderLibrary();
    form.reset();
    dialog.close();
});

shelf.addEventListener("click", (event) => {
    // Listen on the shelf itself. Clicks from its current cards bubble up,
    // so this handler still works after renderLibrary replaces the cards.
    const button = event.target.closest("button[data-action]");

    if (!button) {
        return;
    }

    const id = button.closest("[data-id]").dataset.id;
    const index = myLibrary.findIndex((book) => book.id === id);

    if (index === -1) {
        return;
    }

    if (button.dataset.action === "remove") {
        // Remove one object at the position we found by ID, then redraw.
        myLibrary.splice(index, 1);
        renderLibrary();
        newBookButton.focus();
    } else {
        // Call the shared method on this exact book, then redraw its status.
        myLibrary[index].toggleRead();
        renderLibrary();

        // Rendering replaced the clicked button. Return focus to its new copy.
        shelf.querySelector(`[data-id="${id}"] [data-action="toggle"]`).focus();
    }
});

// Start with sample data so you can check the layout before adding a book.
addBookToLibrary("Kindred", "Octavia E. Butler", 288, true);
addBookToLibrary("A Wizard of Earthsea", "Ursula K. Le Guin", 183, false);
renderLibrary();