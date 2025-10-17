const Book = function (title, author, pages, hasRead) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.hasRead = hasRead;
    this.id = crypto.randomUUID();
}

const library = [ 
    new Book("The Pragmatic Programmer", "Andrew Hunt and David Thomas", 352, true, crypto.randomUUID()),
    new Book("Clean Code", "Robert C. Martin", 464, true, crypto.randomUUID()), new Book("Eloquent JavaScript", "Marijn Haverbeke", 472, false, crypto.randomUUID()),
    new Book("You Don't Know JS Yet", "Kyle Simpson",  278, false, crypto.randomUUID()), new Book("Introduction to Algorithms", "Thomas H. Cormen", 1312, true, crypto.randomUUID())
];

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
        cardElem.setAttribute('data-attribute', book.id);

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
        deleteBtn.classList.add('error-btn');

        const readBtn = document.createElement('button');
        readBtn.textContent = "Read";
        readBtn.classList.add('success-btn');

        cardElem.appendChild(titleElem);
        cardElem.appendChild(authorElem);
        cardElem.appendChild(pagesElem);
        cardElem.appendChild(hasReadElem);
        cardElem.appendChild(deleteBtn);
        cardElem.appendChild(readBtn);
        cardsElem.appendChild(cardElem);
    })
}

function deleteBook(e) {
    const id = e.target.parentElement.getAttribute('data-attribute');
    library.forEach(book => {
        if (id == book.id && e.target.classList.contains('error-btn')) {
            library.splice(library.indexOf(book), 1);
        }
    })
    displayAllBooks();
}

function readBook(e) {
    const id = e.target.parentElement.getAttribute('data-attribute');
    library.forEach(book => {
        if (id == book.id && e.target.classList.contains('success-btn')) {
            book.toggleReadStatus();
            console.log(book.hasRead)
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
cardSection.addEventListener('click', readBook)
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

Book.prototype.toggleReadStatus = function () {
    this.hasRead = !this.hasRead;
}

function toggleModal(e) {
    e.stopPropagation();
    isModalOpen = !isModalOpen;
    cardSection.parentElement.classList.toggle('invisible');
    createBookForm.classList.toggle('invisible');
}