import { openModal } from "./modal.js";

let currentBooks = [];
let randomBookButton;

export function initRandomBooks(button) {

    randomBookButton = button;

}

export function setCurrentBooks(books) {

    currentBooks = books;

}

export function openRandomBook() {

    if (currentBooks.length === 0) return;

    randomBookButton.disabled = true;
    randomBookButton.textContent = "Choosing...";

    setTimeout(() => {

        const randomBook =
            currentBooks[
                Math.floor(Math.random() * currentBooks.length)
            ];

        openModal(randomBook);

        randomBookButton.disabled = false;
        randomBookButton.textContent =
            "🎲 Discover a Random Book";

    }, 500);

}

export function initializeRandomBook() {

    randomBookButton.addEventListener(
        "click",
        openRandomBook
    );

}