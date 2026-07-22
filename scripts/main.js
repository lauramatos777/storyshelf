/**
 * StoryShelf
 * Google Books API
 */

document.addEventListener("DOMContentLoaded", () => {

    // ==========================
    // ELEMENTOS
    // ==========================

    const booksGrid = document.getElementById("booksGrid");
    const searchForm = document.querySelector(".search-form");
    const searchInput = document.querySelector(".search-input");
    const emptyState = document.getElementById("emptyState");

    const heroQuote = document.getElementById("heroQuote");
    const heroQuoteAuthor = document.getElementById("heroQuoteAuthor");

    // ==========================
    // QUOTES
    // ==========================

    const quotes = [
        {
            text: "A room without books is like a body without a soul.",
            author: "Cicero"
        },
        {
            text: "Books are a uniquely portable magic.",
            author: "Stephen King"
        },
        {
            text: "There is no friend as loyal as a book.",
            author: "Ernest Hemingway"
        },
        {
            text: "Reading brings us unknown friends.",
            author: "Honoré de Balzac"
        },
        {
            text: "Today a reader, tomorrow a leader.",
            author: "Margaret Fuller"
        },
        {
            text: "Once you learn to read, you will be forever free.",
            author: "Frederick Douglass"
        },
        {
            text: "A reader lives a thousand lives before he dies.",
            author: "George R. R. Martin"
        },
        {
            text: "Books are mirrors: you only see in them what you already have inside you.",
            author: "Carlos Ruiz Zafón"
        },
        {
            text: "Reading is dreaming with open eyes.",
            author: "Anonymous"
        },
        {
            text: "The only thing that you absolutely have to know is the location of the library.",
            author: "Albert Einstein"
        }
    ];

    function loadRandomQuote() {

        const random =
            quotes[Math.floor(Math.random() * quotes.length)];

        heroQuote.textContent = `"${random.text}"`;
        heroQuoteAuthor.textContent = `— ${random.author}`;

    }

    loadRandomQuote();

    // ==========================
    // GOOGLE BOOKS
    // ==========================

    const API_KEY = "AIzaSyBBcvkyHrEQDdIZKLPsRjaKGqne-m6pW9I";

    async function searchBooks(query) {

    booksGrid.innerHTML = "";
    emptyState.classList.add("hidden");

    try {

        const response = await fetch(
            `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}&maxResults=20&key=${API_KEY}`
        );

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();

        if (!data.items || data.items.length === 0) {
            emptyState.classList.remove("hidden");
            return;
        }

        renderBooks(data.items);

    } catch (error) {

        console.error("Google Books API:", error);

        emptyState.textContent =
            "Unable to load books. Please try again later.";

        emptyState.classList.remove("hidden");
    }
}

    // ==========================
    // RENDER
    // ==========================

    function renderBooks(books) {

        booksGrid.innerHTML = "";

        books.forEach(book => {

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

            const description =
                info.description ??
                "No description available.";

            const card = document.createElement("article");

            card.className = "book-card";

            card.innerHTML = `
            
<img
class="book-cover"
src="${image}"
alt="${info.title}"
>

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

        });

    }

    // ==========================
    // SEARCH
    // ==========================

    searchForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const query = searchInput.value.trim();

        if (!query) return;

        searchBooks(query);

    });

    // ==========================
    // INITIAL LOAD
    // ==========================

    searchBooks("classic literature");

});