import { isFavorite, toggleFavorite } from "./favorites.js";
import { openModal } from "./modal.js";

export function renderBooks(books, booksGrid) {

    booksGrid.innerHTML = "";

    books.forEach((book) => {

        const info = book.volumeInfo;

        const image =
            info.imageLinks?.thumbnail ??
            "https://placehold.co/300x450/F7F3EB/8C5A3C?text=No+Cover";

        const author =
            info.authors?.join(", ") ??
            "Unknown author";

        const year =
            info.publishedDate?.substring(0, 4) ??
            "----";

        const category =
            info.categories?.[0] ??
            "Book";

        const card = document.createElement("article");
        card.className = "book-card";

        card.innerHTML = `
<button class="favorite-button" aria-label="Favorite book">

<svg
class="favorite-icon ${isFavorite(book.id) ? "is-favorite" : ""}"
viewBox="0 0 24 24"
fill="currentColor">

<path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5A4.5 4.5 0 016.5 4c1.74 0 3.41.81 4.5 2.09A6.02 6.02 0 0115.5 4 4.5 4.5 0 0120 8.5c0 3.78-3.4 6.86-8.55 11.54z"/>

</svg>

</button>

<img
class="book-cover"
src="${image}"
alt="${info.title}">

<div class="book-info">

<h3 class="book-title">
${info.title}
</h3>

<p class="book-author">
${author}
</p>

<div class="book-meta">

<span class="book-year">
${year}
</span>

<span class="book-genre">
${category}
</span>

</div>

</div>
`;

        booksGrid.appendChild(card);

        const favoriteButton = card.querySelector(".favorite-button");

        favoriteButton.addEventListener("click", (event) => {

            event.stopPropagation();

            toggleFavorite(book, favoriteButton);

        });

        card.addEventListener("click", () => {

            openModal(book);

        });

    });

}