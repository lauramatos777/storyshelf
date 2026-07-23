let modalOverlay;
let modalCover;
let modalTitle;
let modalAuthor;
let modalYear;
let modalGenre;
let modalDescription;

export function initModal(elements) {
    modalOverlay = elements.modalOverlay;
    modalCover = elements.modalCover;
    modalTitle = elements.modalTitle;
    modalAuthor = elements.modalAuthor;
    modalYear = elements.modalYear;
    modalGenre = elements.modalGenre;
    modalDescription = elements.modalDescription;
}

export function openModal(book) {

    const info = book.volumeInfo;

    modalCover.src =
        info.imageLinks?.thumbnail ??
        "https://placehold.co/300x450/F7F3EB/8C5A3C?text=No+Cover";

    modalCover.alt = info.title;

    modalTitle.textContent = info.title;

    modalAuthor.textContent =
        info.authors?.join(", ") ??
        "Unknown author";

    modalYear.textContent =
        info.publishedDate?.substring(0, 4) ??
        "----";

    modalGenre.textContent =
        info.categories?.[0] ??
        "Book";

    modalDescription.innerHTML =
        info.description ??
        "No description available.";

    modalOverlay.classList.add("is-open");

    document.body.style.overflow = "";
}

export function closeModal() {

    modalOverlay.classList.remove("is-open");

    document.body.style.overflow = "";

}

export function initializeModal(elements) {

    initModal(elements);

    elements.modalClose.addEventListener("click", closeModal);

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

}