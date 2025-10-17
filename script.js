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

function displayAllBooks() {
    const cardsElem = document.querySelector('.cards');
    // const html = `
    //     <div class="card">
    //         <p>Title Name: <span class="title"></span></p>
    //         <p>Author Name: <span class="author"></span></p>
    //         <p>Number of Pages: <span class="pages"></span></p>
    //         <p><span class="hasRead"></span></p>
    //     </div>
    // `;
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

displayAllBooks();

const addBtn = document.querySelector('#addBtn');
const createBookForm = document.querySelector('#createBookForm');
const cardSection = document.querySelector('.cards');
addBtn.addEventListener('click', toggleModel);

function toggleModel() {
    cardSection.classList.toggle('invisible');
    createBookForm.classList.toggle('invisible');
}