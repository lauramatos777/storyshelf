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
  const modalOverlay = document.getElementById("modalOverlay");
  const modalClose = document.getElementById("modalClose");

  const modalCover = document.getElementById("modalCover");
  const modalTitle = document.getElementById("modalTitle");
  const modalAuthor = document.getElementById("modalAuthor");
  const modalYear = document.getElementById("modalYear");
  const modalGenre = document.getElementById("modalGenre");
  const modalDescription = document.getElementById("modalDescription");
  const loading = document.getElementById("loading");
  const randomBookButton = document.getElementById("randomBookButton");
  const favoritesPanel = document.getElementById("favoritesPanel");
  const favoritesToggle = document.getElementById("favoritesToggle");
  const closeFavorites = document.getElementById("closeFavorites");
  const favoritesList = document.getElementById("favoritesList");
  let currentBooks = [];
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  let debounceTimer;

  // ==========================
  // QUOTES
  // ==========================

  const quotes = [
    {
      text: "A room without books is like a body without a soul.",
      author: "Cicero",
    },
    {
      text: "Books are a uniquely portable magic.",
      author: "Stephen King",
    },
    {
      text: "There is no friend as loyal as a book.",
      author: "Ernest Hemingway",
    },
    {
      text: "Reading brings us unknown friends.",
      author: "Honoré de Balzac",
    },
    {
      text: "Today a reader, tomorrow a leader.",
      author: "Margaret Fuller",
    },
    {
      text: "Once you learn to read, you will be forever free.",
      author: "Frederick Douglass",
    },
    {
      text: "A reader lives a thousand lives before he dies.",
      author: "George R. R. Martin",
    },
    {
      text: "Books are mirrors: you only see in them what you already have inside you.",
      author: "Carlos Ruiz Zafón",
    },
    {
      text: "Reading is dreaming with open eyes.",
      author: "Anonymous",
    },
    {
      text: "The only thing that you absolutely have to know is the location of the library.",
      author: "Albert Einstein",
    },
  ];

  function loadRandomQuote() {
    const random = quotes[Math.floor(Math.random() * quotes.length)];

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

    loading.classList.remove("hidden");

    try {
      const response = await fetch(
        `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}&maxResults=20&key=${API_KEY}`,
      );

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      const data = await response.json();

      if (!data.items || data.items.length === 0) {
        loading.classList.add("hidden");

        emptyState.classList.remove("hidden");

        return;
      }

      currentBooks = data.items;
      renderBooks(currentBooks);
      loading.classList.add("hidden");
    } catch (error) {
      console.error("Google Books API:", error);

      loading.classList.add("hidden");

      emptyState.textContent = "Unable to load books. Please try again later.";

      emptyState.classList.remove("hidden");
    }
  }

  // ==========================
  // RENDER
  // ==========================

  function saveFavorites() {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }

  function updateFavoritesCount(){

    favoritesCount.textContent = favorites.length;

}

  function isFavorite(bookId) {
    return favorites.some((book) => book.id === bookId);
  }

  function toggleFavorite(book, button) {
    const index = favorites.findIndex((item) => item.id === book.id);

    if (index >= 0) {
      favorites.splice(index, 1);
    } else {
      favorites.push(book);
    }

    saveFavorites();

    updateFavoritesCount();

    renderFavorites();

    button.querySelector(".favorite-icon").classList.toggle("is-favorite");
  }

  function renderFavorites() {
    favoritesList.innerHTML = "";

    if (favorites.length === 0) {
      favoritesList.innerHTML = `
            <p>No favorite books yet.</p>
        `;

      return;
    }

    favorites.forEach((book) => {
      const info = book.volumeInfo;

      favoritesList.innerHTML += `

        <div class="favorite-item">

            <img
                src="${info.imageLinks?.thumbnail ?? "https://placehold.co/60x90"}"
                class="favorite-cover"
            >

            <div>

                <strong>${info.title}</strong>

                <p>${info.authors?.join(", ") ?? "Unknown author"}</p>

            </div>

        </div>

        `;
    });
  }

  function renderBooks(books) {
    booksGrid.innerHTML = "";

    books.forEach((book, index) => {
      const info = book.volumeInfo;

      const image =
        info.imageLinks?.thumbnail ??
        "https://placehold.co/300x450/F7F3EB/8C5A3C?text=No+Cover";

      const author = info.authors?.join(", ") ?? "Unknown author";

      const year = info.publishedDate?.substring(0, 4) ?? "----";

      const category = info.categories?.[0] ?? "Book";

      const description = info.description ?? "No description available.";

      const card = document.createElement("article");

      card.className = "book-card";
      card.dataset.index = index;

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

  function openModal(book) {
    const info = book.volumeInfo;

    modalCover.src =
      info.imageLinks?.thumbnail ??
      "https://placehold.co/300x450/F7F3EB/8C5A3C?text=No+Cover";

    modalCover.alt = info.title;

    modalTitle.textContent = info.title;

    modalAuthor.textContent = info.authors?.join(", ") ?? "Unknown author";

    modalYear.textContent = info.publishedDate?.substring(0, 4) ?? "----";

    modalGenre.textContent = info.categories?.[0] ?? "Book";

    modalDescription.innerHTML =
      info.description ?? "No description available.";

    modalOverlay.classList.add("is-open");

    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modalOverlay.classList.remove("is-open");

    document.body.style.overflow = "";
  }

  function openRandomBook() {
    if (currentBooks.length === 0) return;

    randomBookButton.disabled = true;
    randomBookButton.textContent = "Choosing...";

    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * currentBooks.length);

      openModal(currentBooks[randomIndex]);

      randomBookButton.disabled = false;
      randomBookButton.textContent = "🎲 Discover a Random Book";
    }, 500);
  }

  favoritesToggle.addEventListener("click", () => {
    renderFavorites();

    favoritesPanel.classList.add("open");
  });

  closeFavorites.addEventListener("click", () => {
    favoritesPanel.classList.remove("open");
  });

  function handleSearch() {
    const query = searchInput.value.trim();

    if (!query) {
      booksGrid.innerHTML = "";
      emptyState.classList.add("hidden");

      // Carrega novamente a busca padrão
      searchBooks("bestseller");

      return;
    }

    searchBooks(query);
  }

  // ==========================
  // SEARCH
  // ==========================

  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();

    handleSearch();
  });

  searchInput.addEventListener("input", () => {

    clearTimeout(debounceTimer);

    debounceTimer = setTimeout(() => {

        handleSearch();

    }, 500);

});

  modalClose.addEventListener("click", closeModal);
  randomBookButton.addEventListener("click", openRandomBook);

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
    // INITIAL LOAD
    // ==========================

    updateFavoritesCount();

    renderFavorites();

    searchBooks("bestseller");
});
