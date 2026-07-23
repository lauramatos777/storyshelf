import { initApi, searchBooks } from "./api.js";

import {
    initModal,
    closeModal
} from "./modal.js";

import {
    initFavorites,
    renderFavorites
} from "./favorites.js";

import {
    initRandomBooks,
    initializeRandomBook
} from "./random.js";

import {
    initQuotes,
    loadRandomQuote
} from "./quotes.js";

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

    const loading = document.getElementById("loading");

    const randomBookButton =
        document.getElementById("randomBookButton");

    const favoritesToggle =
        document.getElementById("favoritesToggle");

    const favoritesPanel =
        document.getElementById("favoritesPanel");

    const closeFavorites =
        document.getElementById("closeFavorites");

    const favoritesList =
        document.getElementById("favoritesList");

    const favoritesCount =
        document.getElementById("favoritesCount");

    const modalOverlay =
        document.getElementById("modalOverlay");

    const modalClose =
        document.getElementById("modalClose");

    const modalCover =
        document.getElementById("modalCover");

    const modalTitle =
        document.getElementById("modalTitle");

    const modalAuthor =
        document.getElementById("modalAuthor");

    const modalYear =
        document.getElementById("modalYear");

    const modalGenre =
        document.getElementById("modalGenre");

    const modalDescription =
        document.getElementById("modalDescription");

    // ==========================
    // INICIALIZA MÓDULOS
    // ==========================

    initApi({
        booksGrid,
        emptyState,
        loading
    });

    initQuotes(
        heroQuote,
        heroQuoteAuthor
    );

    initFavorites(
        favoritesCount,
        favoritesList
    );

    initRandomBooks(
        randomBookButton
    );

    initModal({
        modalOverlay,
        modalCover,
        modalTitle,
        modalAuthor,
        modalYear,
        modalGenre,
        modalDescription
    });

    // ==========================
    // QUOTE
    // ==========================

    loadRandomQuote();

    // ==========================
    // FAVORITOS
    // ==========================

    favoritesToggle.addEventListener("click", () => {

        renderFavorites();

        favoritesPanel.classList.add("open");

    });

    closeFavorites.addEventListener("click", () => {

        favoritesPanel.classList.remove("open");

    });

    // ==========================
    // BUSCA
    // ==========================

    let debounce;

    function handleSearch() {

        const query = searchInput.value.trim();

        searchBooks(query || "bestseller");

    }

    searchForm.addEventListener("submit", (event) => {

        event.preventDefault();

        handleSearch();

    });

    searchInput.addEventListener("input", () => {

        clearTimeout(debounce);

        debounce = setTimeout(handleSearch, 500);

    });

    // ==========================
    // MODAL
    // ==========================

    modalClose.addEventListener(
        "click",
        closeModal
    );

    modalOverlay.addEventListener("click", (event) => {

        if (event.target === modalOverlay) {

            closeModal();

        }

    });

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {

            closeModal();

        }

    });

    // ==========================
    // RANDOM
    // ==========================

    initializeRandomBook();

    // ==========================
    // INITIAL LOAD
    // ==========================

    renderFavorites();

    searchBooks("bestseller");

});