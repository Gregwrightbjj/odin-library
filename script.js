// This array stores the books. The cards on the page are drawn from this array.
const myLibrary = [];

function Book(title, author, pages, read) {
    if (!new.target) {
        throw new Error("Use new Book(...) to create a book.");
    }

    // Give each book a unique ID. Two books can share a title, and a book's
    // position in the array can change when you remove another book.
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}

// Every book can use this shared method. In book.toggleRead(), "this"
// means the specific book you called the method on. The ! flips true to
// false or false to true.
Book.prototype.toggleRead = function () {
    this.read = !this.read;
};

function addBookToLibrary(title, author, pages, read) {
    const book = new Book(title, author, pages, read);
    myLibrary.push(book);
}

// querySelector finds an element in the HTML. A selector starting with #
// looks for an ID, so "#book-form" finds the element with id="book-form".
const shelf = document.querySelector("#shelf");
const cardTemplate = document.querySelector("#book-card");
const bookCount = document.querySelector("#book-count");
const emptyMessage = document.querySelector("#empty-message");
const newBookButton = document.querySelector("#new-book");
const dialog = document.querySelector("#book-dialog");
const form = document.querySelector("#book-form");
const cancelButton = document.querySelector("#cancel-book");

function renderLibrary() {
    // Clear the displayed cards, then redraw them from the current array.
    shelf.replaceChildren();

    for (const book of myLibrary) {
        // Copy the HTML template. Passing true copies everything inside it too.
        const card = cardTemplate.content.firstElementChild.cloneNode(true);

        // This becomes data-id on the card. When someone clicks a card button,
        // we use that ID to find the corresponding book in the array.
        card.dataset.id = book.id;

        // textContent displays what the user typed as plain text.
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
    // Open the dialog over the page. The HTML's autofocus puts the cursor
    // in the Title field.
    dialog.showModal();
});

cancelButton.addEventListener("click", () => {
    dialog.close();
});

// Each row pairs an input with its own message for an empty field.
// namedItem("author") finds the control with name="author" in this form.
const requiredBookFields = [
    [form.elements.namedItem("title"), "Enter a book title."],
    [form.elements.namedItem("author"), "Enter an author name."],
    [form.elements.namedItem("pages"), "Enter the number of pages."],
];

form.addEventListener("input", (event) => {
    // event.target is the input the user just edited. Clear that input's
    // old custom message so it can pass validation once corrected.
    // A custom error stays active until setCustomValidity("") clears it.
    const entry = requiredBookFields.find(([field]) => field === event.target);

    if (entry) {
        const [field] = entry;
        field.setCustomValidity("");
    }
});

form.addEventListener("submit", (event) => {
    // The HTML's novalidate lets this handler run even if a required field
    // is empty. preventDefault stops the form from navigating away.
    event.preventDefault();

    for (const [field, message] of requiredBookFields) {
        // valueMissing checks the HTML required rule. For example, if Author
        // is empty, give that input our specific "Enter an author name." message.
        // Passing an empty string clears any old custom error. The browser can
        // still enforce the HTML rules, such as requiring at least one page.
        field.setCustomValidity(field.validity.valueMissing ? message : "");
    }

    // reportValidity checks the entire form and shows the first invalid
    // field's message. If it returns false, stop here. The dialog stays open
    // and no book is added.
    if (!form.reportValidity()) {
        return;
    }

    // FormData reads the form values by their HTML name attributes.
    const data = new FormData(form);

    addBookToLibrary(
        data.get("title").trim(),  // Remove spaces from the ends of the title.
        data.get("author").trim(), // Do the same for the author's name.
        Number(data.get("pages")), // Convert the page count from text to a number.
        data.has("read")           // The checkbox is included only if checked.
    );

    // A valid submission adds the book, redraws the shelf, and clears
    // the inputs so the next book starts with a fresh form.
    renderLibrary();
    form.reset();
    dialog.close();
});

shelf.addEventListener("click", (event) => {
    // A click inside a card reaches the shelf. Listening here means the
    // buttons still work after renderLibrary replaces the cards.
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
        // Remove one book at the position we found by ID, then redraw the shelf.
        myLibrary.splice(index, 1);
        renderLibrary();
        newBookButton.focus();
    } else {
        myLibrary[index].toggleRead();
        renderLibrary();

        // Redrawing replaced the clicked button. Put keyboard focus on its new copy.
        shelf.querySelector(`[data-id="${id}"] [data-action="toggle"]`).focus();
    }
});

// Start with two example books so the shelf has something to display.
addBookToLibrary("Kindred", "Octavia E. Butler", 288, true);
addBookToLibrary("A Wizard of Earthsea", "Ursula K. Le Guin", 183, false);
renderLibrary();