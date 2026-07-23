import { openModal } from "./modal.js";
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

let favoritesCount;
let favoritesList;
let toast;
let toastTimeout;

export function initFavorites(countElement, listElement) {

    favoritesCount = countElement;
    favoritesList = listElement;
    toast = document.getElementById("toast");

    updateFavoritesCount();

}

function showToast(message){

    clearTimeout(toastTimeout);

    toast.textContent = message;

    toast.classList.add("show");

    toastTimeout = setTimeout(() => {

        toast.classList.remove("show");

    },2000);

}

export function saveFavorites() {

    localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
    );

}

export function updateFavoritesCount() {

    favoritesCount.textContent = favorites.length;

}

export function isFavorite(bookId) {

    return favorites.some(book => book.id === bookId);

}

export function renderFavorites() {

    favoritesList.innerHTML = "";

    if (favorites.length === 0) {

        favoritesList.innerHTML = `
            <p>No favorite books yet.</p>
        `;

        return;

    }

    favorites.forEach((book) => {
      const info = book.volumeInfo;

      const item = document.createElement("div");

      item.className = "favorite-item";

      item.innerHTML = `

        <img
            class="favorite-cover"
            src="${info.imageLinks?.thumbnail ?? "https://placehold.co/60x90"}"
            alt="${info.title}"
        >

        <div class="favorite-details">

            <strong>${info.title}</strong>

            <p>${info.authors?.join(", ") ?? "Unknown author"}</p>

            <small>${info.publishedDate?.substring(0, 4) ?? "----"}</small>

        </div>

        <button
            class="remove-favorite"
            aria-label="Remove favorite"
        >

            ✕

        </button>

    `;

      item.querySelector(".favorite-details").addEventListener("click", () => {
        openModal(book);
      });

      item
        .querySelector(".remove-favorite")
        .addEventListener("click", (event) => {
          event.stopPropagation();

          removeFavorite(book.id);
        });

      favoritesList.appendChild(item);
    });

}

export function toggleFavorite(book, button) {

    const index = favorites.findIndex(item => item.id === book.id);

    if(index >= 0){

        favorites.splice(index,1);

        showToast("Removed from your shelf.");

    }else{

        favorites.push(book);

        showToast("Added to your shelf ❤️");

    }

    saveFavorites();

    updateFavoritesCount();

    renderFavorites();

    button
        .querySelector(".favorite-icon")
        .classList.toggle("is-favorite");

}

export function removeFavorite(bookId) {

    favorites = favorites.filter(book => book.id !== bookId);

    saveFavorites();

    updateFavoritesCount();

    renderFavorites();

    document
        .querySelectorAll(".favorite-icon")
        .forEach(icon => {

            icon.classList.remove("is-favorite");

        });

}

export function getFavorites() {

    return favorites;

}