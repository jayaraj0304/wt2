const BOOKS = {
  alchemist: {
    title: "The Alchemist",
    author: "Paulo Coelho",
    year: "1988",
    genre: "Adventure, Philosophy",
    summary:
      "A shepherd travels from Spain to Egypt in search of treasure and discovers that purpose, courage, and self-belief matter more than the destination.",
    lesson: "Follow your Personal Legend and trust the journey.",
    highlights: [
      "Dreams become actionable when paired with discipline.",
      "Small signs can help guide important choices.",
      "Growth often comes from leaving the familiar behind."
    ]
  },
  mockingbird: {
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    year: "1960",
    genre: "Classic, Drama",
    summary:
      "Set in the American South, the story examines justice, empathy, and moral courage through the eyes of a young girl and her family.",
    lesson: "Understand people before judging them.",
    highlights: [
      "Courage can be quiet and principled.",
      "Perspective changes how we interpret events.",
      "Fairness requires standing up for others."
    ]
  },
  nineteenEightyFour: {
    title: "1984",
    author: "George Orwell",
    year: "1949",
    genre: "Dystopian, Political Fiction",
    summary:
      "A stark vision of surveillance, propaganda, and state control where individual freedom is slowly erased.",
    lesson: "Protect truth, language, and independent thought.",
    highlights: [
      "Control of information shapes power.",
      "Language influences how people think.",
      "Unchecked authority can rewrite reality."
    ]
  },
  prideAndPrejudice: {
    title: "Pride and Prejudice",
    author: "Jane Austen",
    year: "1813",
    genre: "Romance, Social Satire",
    summary:
      "A witty exploration of class, manners, and mistaken assumptions as Elizabeth Bennet learns to look beyond first impressions.",
    lesson: "Good judgment comes from reflection, not haste.",
    highlights: [
      "Charm is not a substitute for character.",
      "Pride and prejudice distort understanding.",
      "Respect grows through honesty and humility."
    ]
  },
  hobbit: {
    title: "The Hobbit",
    author: "J. R. R. Tolkien",
    year: "1937",
    genre: "Fantasy, Adventure",
    summary:
      "Bilbo Baggins leaves his comfortable home and discovers bravery, wit, and resilience while journeying through a world of dragons and dwarves.",
    lesson: "Ordinary people can do extraordinary things.",
    highlights: [
      "Adventure begins with a single decision.",
      "Courage is often discovered in difficult moments.",
      "Home feels different after meaningful change."
    ]
  }
};

function renderBookHtml(book) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <link rel="stylesheet" href="styles.css" />
  <style>
    /* Minimal fallbacks in case the external stylesheet doesn't load */
    body { margin: 0; padding: 16px; font-family: Arial, Helvetica, sans-serif; }
    .card { background: #ffffff; border: 1px solid #bbbbbb; padding: 16px; }
    h2 { margin: 0 0 10px; }
    p { margin: 0 0 10px; line-height: 1.6; }
    ul { margin: 10px 0 0; padding-left: 18px; }
  </style>
</head>
<body>
  <div class="card">
    <h2>${book.title}</h2>
    <p><strong>Author:</strong> ${book.author}</p>
    <p><strong>Year:</strong> ${book.year}</p>
    <p><strong>Genre:</strong> ${book.genre}</p>
    <p><strong>Summary:</strong> ${book.summary}</p>
    <p><strong>Lesson:</strong> ${book.lesson}</p>
    <ul>
      ${book.highlights.map((point) => `<li>${point}</li>`).join("")}
    </ul>
  </div>
</body>
</html>`;
}

function loadBook(bookId) {
  const book = BOOKS[bookId] || BOOKS.alchemist;
  const contentFrame = document.getElementById("contentFrame");

  if (!contentFrame) {
    return;
  }

  contentFrame.srcdoc = renderBookHtml(book);
  setActiveBook(bookId);
}

function setActiveBook(bookId) {
  const navFrame = document.getElementById("navFrame");

  if (!navFrame || !navFrame.contentDocument) {
    return;
  }

  const buttons = navFrame.contentDocument.querySelectorAll("[data-book-id]");

  buttons.forEach((button) => {
    button.classList.toggle("active", button.dataset.bookId === bookId);
  });
}

window.loadBook = loadBook;
window.BOOKS = BOOKS;
window.renderBookHtml = renderBookHtml;

window.addEventListener("DOMContentLoaded", () => {
  const navFrame = document.getElementById("navFrame");

  if (navFrame) {
    navFrame.addEventListener("load", () => {
      loadBook("alchemist");
    }, { once: true });
  }

  loadBook("alchemist");
});
