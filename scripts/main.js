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
