let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

let favoritesCount;
let favoritesList;

export function initFavorites(countElement, listElement) {

    favoritesCount = countElement;
    favoritesList = listElement;

    updateFavoritesCount();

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

    favorites.forEach(book => {

        const info = book.volumeInfo;

        favoritesList.innerHTML += `

            <div class="favorite-item">

                <img
                    class="favorite-cover"
                    src="${info.imageLinks?.thumbnail ?? "https://placehold.co/60x90"}"
                    alt="${info.title}"
                >

                <div>

                    <strong>${info.title}</strong>

                    <p>${info.authors?.join(", ") ?? "Unknown author"}</p>

                </div>

            </div>

        `;

    });

}

export function toggleFavorite(book, button) {

    const index = favorites.findIndex(
        item => item.id === book.id
    );

    if (index >= 0) {

        favorites.splice(index, 1);

    } else {

        favorites.push(book);

    }

    saveFavorites();

    updateFavoritesCount();

    renderFavorites();

    button
        .querySelector(".favorite-icon")
        .classList.toggle("is-favorite");

}

export function getFavorites() {

    return favorites;

}