import { renderBooks } from "./ui.js";
import { setCurrentBooks } from "./random.js";

const API_KEY = "AIzaSyBBcvkyHrEQDdIZKLPsRjaKGqne-m6pW9I";

let booksGrid;
let emptyState;
let loading;

export function initApi(elements) {

    booksGrid = elements.booksGrid;
    emptyState = elements.emptyState;
    loading = elements.loading;

}

export async function searchBooks(query) {

    booksGrid.innerHTML = "";
    emptyState.classList.add("hidden");

    loading.classList.remove("hidden");

    try {

        const response = await fetch(
            `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}&maxResults=20&key=${API_KEY}`
        );

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();

        loading.classList.add("hidden");

        if (!data.items || data.items.length === 0) {
            emptyState.classList.remove("hidden");
            return;
        }

        setCurrentBooks(data.items);

        renderBooks(data.items, booksGrid);

    } catch (error) {

        console.error("Google Books API:", error);

        loading.classList.add("hidden");

        emptyState.textContent =
            "Unable to load books. Please try again later.";

        emptyState.classList.remove("hidden");

    }

}