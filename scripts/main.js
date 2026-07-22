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
  let currentBooks = [];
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

  searchBooks("bestseller");
});
