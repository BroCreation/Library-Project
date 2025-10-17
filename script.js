const library = [
  {
    title: "The Pragmatic Programmer",
    author: "Andrew Hunt and David Thomas",
    pages: 352,
    hasRead: true,
    id: crypto.randomUUID()
  },
  {
    title: "Clean Code",
    author: "Robert C. Martin",
    pages: 464,
    hasRead: true,
    id: crypto.randomUUID()
  },
  {
    title: "Eloquent JavaScript",
    author: "Marijn Haverbeke",
    pages: 472,
    hasRead: false,
    id: crypto.randomUUID()
  },
  {
    title: "You Don't Know JS Yet",
    author: "Kyle Simpson",
    pages: 278,
    hasRead: false,
    id: crypto.randomUUID()
  },
  {
    title: "Introduction to Algorithms",
    author: "Thomas H. Cormen",
    pages: 1312,
    hasRead: true,
    id: crypto.randomUUID()
  }
];

const Book = function (title, author, pages, hasRead) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.hasRead = hasRead;
    this.id = crypto.randomUUID();
}

function addBookToLibrary(event) {
    event.preventDefault();
    const titleInput = document.querySelector('input#title').value;
    const authorInput = document.querySelector('input#author').value;
    const pagesInput = document.querySelector('input#pages').value;
    const readInput = document.querySelector('input#read').checked;
    
    library.push(new Book(titleInput, authorInput, pagesInput, readInput));
    createBookForm.classList.add('invisible');
    cardSection.parentElement.classList.remove('invisible');
    displayAllBooks();
}

function displayAllBooks() {
    const cardsElem = document.querySelector('.cards');
    cardsElem.innerHTML = '';

    library.forEach((book) => {
        const cardElem = document.createElement('div');
        cardElem.classList.add('card');
        const titleElem = document.createElement('p');
        titleElem.innerHTML = `Title Name: <span class="title">${book.title}</span>`;
        const authorElem = document.createElement('p');
        authorElem.innerHTML = `Author Name: <span class="author">${book.author}</span>`;
        const pagesElem = document.createElement('p');
        pagesElem.innerHTML = `Number of Pages: <span class="pages">${book.pages}</span>`;
        const hasReadElem = document.createElement('p');
        hasReadElem.innerHTML = (book.hasRead) ? `You have read this book atleast once.` : `You haven't read this book.`;

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = "Delete";
        deleteBtn.setAttribute('data-attribute', book.id);
        deleteBtn.classList.add('error-btn');

        cardElem.appendChild(titleElem);
        cardElem.appendChild(authorElem);
        cardElem.appendChild(pagesElem);
        cardElem.appendChild(hasReadElem);
        cardElem.appendChild(deleteBtn);
        cardsElem.appendChild(cardElem);
    })
}

function deleteBook(e) {
    library.forEach(book => {
        if (e.target.getAttribute('data-attribute') == book.id) {
            library.splice(library.indexOf(book), 1);
        }
    })
    displayAllBooks();
}

const addBtn = document.querySelector('#addBtn');
const createBookForm = document.querySelector('#createBookForm');
const cardSection = document.querySelector('.cards');

document.addEventListener('DOMContentLoaded', displayAllBooks);
document.addEventListener('click', closeModal);
addBtn.addEventListener('click', toggleModal);
cardSection.addEventListener('click', deleteBook)
createBookForm.addEventListener('submit', addBookToLibrary);

let isModalOpen = false;

function closeModal(e) {
    // if modal is open and the element (e.target)
    // I am clicking on is NOT inside of createForm then close Modal
    if (isModalOpen && !createBookForm.contains(e.target) && !addBtn.contains(e.target)) {
        isModalOpen = false;
        createBookForm.classList.add('invisible');
        cardSection.parentElement.classList.remove('invisible');
        console.log('Modal closed by outside click');
    }
}

function toggleModal(e) {
    e.stopPropagation();
    isModalOpen = !isModalOpen;
    cardSection.parentElement.classList.toggle('invisible');
    createBookForm.classList.toggle('invisible');
}