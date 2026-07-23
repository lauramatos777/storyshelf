# StoryShelf

A modern front-end web application that helps readers discover books through the Google Books API. StoryShelf combines elegant interface design with a smooth search experience, allowing users to search thousands of books, save favorites, and discover unexpected reads.

## Live Demo

GitHub Pages: (https://lauramatos777.github.io/storyshelf/)

## Project Overview

StoryShelf is a responsive book discovery application built with Vanilla JavaScript and powered by the Google Books API.

The application allows users to search for books, explore detailed information, build a personal reading shelf with LocalStorage, and discover random recommendations through a clean, calm, and intuitive interface inspired by bookstores and libraries.

The project was developed with a strong focus on user experience, responsive design, clean code organization, and reusable components.

---

## Tech Stack

- HTML5
- CSS3
- JavaScript (ES Modules)
- Google Books API
- LocalStorage
- Google Fonts
- Lucide Icons

---

## Key Features

- Search books by title, author, or keyword
- Live search with debounce
- Google Books API integration
- Detailed book information modal
- Favorite books saved with LocalStorage
- Favorites side panel
- Random book recommendation
- Inspirational reading quotes
- Loading and empty states
- Toast notifications
- Fully responsive layout
- Modular CSS architecture
- Modular JavaScript structure
- Semantic HTML
- Accessibility-friendly interactions

---

## Design Concept

StoryShelf was inspired by the atmosphere of independent bookstores and classic libraries.

Instead of creating a traditional search application, the goal was to provide a calm and enjoyable browsing experience through elegant typography, warm colors, generous spacing, and subtle interactions that encourage exploration without overwhelming the user.

The interface combines editorial aesthetics with modern front-end practices to create a polished reading-focused experience.

---

## Project Structure

```text
storyshelf/
├── scripts/
│   ├── api.js
│   ├── favorites.js
│   ├── main.js
│   ├── modal.js
│   ├── quotes.js
│   ├── random.js
│   ├── search.js
│   └── ui.js
│
├── styles/
│   ├── base.css
│   ├── books.css
│   ├── favorites.css
│   ├── hero.css
│   ├── modal.css
│   ├── responsive.css
│   ├── search.css
│   └── style.css
│
├── index.html
└── README.md
```

---

## Getting Started

1. Clone this repository.

2. Open the project folder in Visual Studio Code.

3. Replace the Google Books API key inside `scripts/api.js`.

4. Install the Live Server extension if it is not already installed.

5. Open `index.html` and click **Go Live**.

---

## Manual Testing

- Search for different books and authors.
- Verify that live search updates automatically while typing.
- Open book details using the modal.
- Add and remove favorite books.
- Refresh the page and confirm favorites persist.
- Test the random book feature.
- Verify loading and empty states.
- Test the application on desktop, tablet, and mobile devices.
- Navigate using only the keyboard and confirm visible focus states.

---

## What I Learned

Developing StoryShelf significantly improved my understanding of front-end application architecture.

Throughout the project I practiced:

- Consuming REST APIs with Fetch API
- Working with asynchronous JavaScript (Async/Await)
- Managing application state
- Using LocalStorage
- Creating reusable UI components
- Organizing JavaScript into modules
- Building responsive layouts
- Improving accessibility
- Structuring scalable CSS files
- Creating a polished user experience with small interactions

This project also reinforced the importance of separating concerns, writing maintainable code, and designing interfaces that balance aesthetics with usability.

---

## Future Improvements

- Search filters by category
- Language filters
- Sort books by popularity or publication date
- Similar books recommendations
- Reading wishlist
- Reading progress tracker
- Dark mode
- Improved animations and microinteractions
- Better accessibility support
- Performance optimization and caching

---

## Screenshots

### Home

![Home](assets/screenshots/hero.png)

### Search Results

![Search Results](assets/screenshots/search-results.png)

### Favorites

![Favorites](assets/screenshots/favorites-panel.png)

### Book Details

![Book Details](assets/screenshots/book-modal.png)

### Mobile Version

![Mobile](assets/screenshots/mobile.png)

---

## Author

**Laura Matos**

Front-End Developer | Portfolio Project

StoryShelf is part of my personal portfolio and represents my approach to building elegant, responsive, and user-centered web applications using modern front-end technologies.