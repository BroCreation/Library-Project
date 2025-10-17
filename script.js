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

function addBookToLibrary(event) {
    event.preventDefault();
    const titleInput = document.querySelector('input#title').value;
    const authorInput = document.querySelector('input#author').value;
    const pagesInput = document.querySelector('input#pages').value;
    const readInput = document.querySelector('input#read').checked;
    
    library.push(new Book(titleInput, authorInput, pagesInput, readInput));
    toggleModal();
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
        cardElem.appendChild(titleElem);
        cardElem.appendChild(authorElem);
        cardElem.appendChild(pagesElem);
        cardElem.appendChild(hasReadElem);
        cardsElem.appendChild(cardElem);
    })
}


const addBtn = document.querySelector('#addBtn');
const createBookForm = document.querySelector('#createBookForm');
const cardSection = document.querySelector('.cards');

document.addEventListener('DOMContentLoaded', displayAllBooks);
document.addEventListener('click', closeModal);
addBtn.addEventListener('click', toggleModal);
createBookForm.addEventListener('submit', addBookToLibrary);

let isModalOpen = false;

function closeModal(e) {
    // if modal is open and the element (e.target)
    // I am clicking on is NOT inside of createForm then close Modal
    if (isModalOpen && !createBookForm.contains(e.target)) {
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
    console.log(isModalOpen)
}