const library = [];

const Book = function (title, author, pages, hasRead) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.hasRead = hasRead;
}

function addBookToLibrary() {
    const title = prompt('Enter title: ');
    const author = prompt('Enter author name: ');
    const pages = prompt('Enter number of pages: ');
    const response = prompt('Have you read this book? (Y/N): ').toUpperCase(); 
    let hasRead;
    if (response === 'Y') {
        hasRead = true;
    } else {
        hasRead = false;
    }
    library.push(new Book(title, author, pages, hasRead));
    console.dir(library);
}

addBookToLibrary();