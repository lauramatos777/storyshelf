/**
 * StoryShelf - Book Modal
 * Handles opening/closing the book details modal when a book card is clicked.
 * No API integration yet — data is read directly from the card's DOM/dataset.
 */

document.addEventListener('DOMContentLoaded', () => {
  const bookCards = document.querySelectorAll('.book-card');
  const modalOverlay = document.getElementById('modalOverlay');
  const modalClose = document.getElementById('modalClose');
  const modalCover = document.getElementById('modalCover');
  const modalTitle = document.getElementById('modalTitle');
  const modalAuthor = document.getElementById('modalAuthor');
  const modalYear = document.getElementById('modalYear');
  const modalGenre = document.getElementById('modalGenre');
  const modalDescription = document.getElementById('modalDescription');
  const heroQuote = document.getElementById('heroQuote');
  const heroQuoteAuthor = document.getElementById('heroQuoteAuthor');
  const searchInput = document.querySelector('.search-input');
  const randomBookButton = document.getElementById('randomBookButton');
  const emptyState = document.getElementById('emptyState');

  const quotes = [
    {
      text: "A room without books is like a body without a soul.",
      author: "Cicero",
    },
    {
      text: "There is no friend as loyal as a book.",
      author: "Ernest Hemingway",
    },
    {
      text: "A reader lives a thousand lives before he dies.",
      author: "George R. R. Martin",
    },
    {
      text: "Books are a uniquely portable magic.",
      author: "Stephen King",
    },
    {
      text: "Reading is dreaming with open eyes.",
      author: "Anonymous",
    },
    {
      text: "The only thing that you absolutely have to know is the location of the library.",
      author: "Albert Einstein",
    },
    {
      text: "Once you learn to read, you will be forever free.",
      author: "Frederick Douglass",
    },
    {
      text: "Books are mirrors: you only see in them what you already have inside you.",
      author: "Carlos Ruiz Zafón",
    },
    {
      text: "Reading brings us unknown friends.",
      author: "Honoré de Balzac",
    },
    {
      text: "Today a reader, tomorrow a leader.",
      author: "Margaret Fuller",
    },
  ];

  function loadRandomQuote() {
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

    heroQuote.textContent = `"${randomQuote.text}"`;
    heroQuoteAuthor.textContent = `— ${randomQuote.author}`;
  }

function filterBooks(searchTerm) {
  const normalizedSearch = searchTerm.trim().toLowerCase();

  let visibleBooks = 0;

  bookCards.forEach((card) => {
    const title = card.querySelector(".book-title").textContent.toLowerCase();
    const author = card.querySelector(".book-author").textContent.toLowerCase();
    const genre = card.querySelector(".book-genre").textContent.toLowerCase();

    const matches =
      title.includes(normalizedSearch) ||
      author.includes(normalizedSearch) ||
      genre.includes(normalizedSearch);

    card.classList.toggle("hidden", !matches);

    if (matches) {
      visibleBooks++;
    }
  });

  emptyState.classList.toggle("hidden", visibleBooks > 0);
}

  loadRandomQuote();

  searchInput.addEventListener("input", (event) => {
    filterBooks(event.target.value);
  });

  

  let lastFocusedElement = null;

  /**
   * Extracts book data from a card element's DOM/dataset.
   * @param {HTMLElement} card
   * @returns {{cover: string, title: string, author: string, year: string, genre: string, description: string}}
   */
  function getBookDataFromCard(card) {
    const cover = card.querySelector('.book-cover');
    const title = card.querySelector('.book-title');
    const author = card.querySelector('.book-author');
    const year = card.querySelector('.book-year');
    const genre = card.querySelector('.book-genre');

    return {
      cover: cover ? cover.src : '',
      coverAlt: cover ? cover.alt : '',
      title: title ? title.textContent : '',
      author: author ? author.textContent : '',
      year: year ? year.textContent : '',
      genre: genre ? genre.textContent : '',
      description: card.dataset.description || 'No description available.'
    };
  }

  /**
   * Fills the modal with the given book data.
   * @param {ReturnType<typeof getBookDataFromCard>} book
   */
  function fillModal(book) {
    modalCover.src = book.cover;
    modalCover.alt = book.coverAlt;
    modalTitle.textContent = book.title;
    modalAuthor.textContent = book.author;
    modalYear.textContent = book.year;
    modalGenre.textContent = book.genre;
    modalDescription.textContent = book.description;
  }

  /**
   * Opens the modal with the data from the clicked card.
   * @param {HTMLElement} card
   */
  function openModal(card) {
    const book = getBookDataFromCard(card);
    fillModal(book);

    lastFocusedElement = document.activeElement;

    modalOverlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';

    modalClose.focus();
  }

  function openRandomBook() {
    const randomIndex = Math.floor(Math.random() * bookCards.length);

    openModal(bookCards[randomIndex]);
  }

  function closeModal() {
    modalOverlay.classList.remove('is-open');
    document.body.style.overflow = '';

    if (lastFocusedElement) {
      lastFocusedElement.focus();
    }
  }

  bookCards.forEach((card) => {
    card.addEventListener('click', () => openModal(card));

    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openModal(card);
      }
    });
  });

  modalClose.addEventListener('click', closeModal);
  randomBookButton.addEventListener('click', openRandomBook);

  modalOverlay.addEventListener('click', (event) => {
    if (event.target === modalOverlay) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modalOverlay.classList.contains('is-open')) {
      closeModal();
    }
  });
});
