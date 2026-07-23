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

let heroQuote;
let heroQuoteAuthor;

export function initQuotes(quoteElement, authorElement) {

    heroQuote = quoteElement;
    heroQuoteAuthor = authorElement;

}

export function loadRandomQuote() {

    const random =
        quotes[Math.floor(Math.random() * quotes.length)];

    heroQuote.textContent = `"${random.text}"`;
    heroQuoteAuthor.textContent = `— ${random.author}`;

}