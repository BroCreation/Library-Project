const library = [
  {
    title: "The Pragmatic Programmer",
    author: "Andrew Hunt and David Thomas",
    pages: 352,
    hasRead: true
  },
  {
    title: "Clean Code",
    author: "Robert C. Martin",
    pages: 464,
    hasRead: true
  },
  {
    title: "Eloquent JavaScript",
    author: "Marijn Haverbeke",
    pages: 472,
    hasRead: false
  },
  {
    title: "You Don't Know JS Yet",
    author: "Kyle Simpson",
    pages: 278,
    hasRead: false
  },
  {
    title: "Introduction to Algorithms",
    author: "Thomas H. Cormen",
    pages: 1312,
    hasRead: true
  }
];

const Book = function (title, author, pages, hasRead) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.hasRead = hasRead;
    this.id = crypto.randomUUID();
}

function addBookToLibrary() {
    // const title = prompt('Enter title: ');
    // const author = prompt('Enter author name: ');
    // const pages = prompt('Enter number of pages: ');
    // const response = prompt('Have you read this book? (Y/N): ').toUpperCase(); 
    let hasRead;
    if (response === 'Y') {
        hasRead = true;
    } else {
        hasRead = false;
    }
    library.push(new Book(title, author, pages, hasRead));
    console.dir(library);
}

const addBtn = document.querySelector('#addBtn');
const createBookForm = document.querySelector('#createBookForm');
addBtn.addEventListener('click', toggleModel);

function toggleModel() {
    createBookForm.classList.toggle('invisible');
}