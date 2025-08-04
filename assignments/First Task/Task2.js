class LibraryItem {
    #title;
    #author;
    #isRead;

    constructor(title, author, isRead = false) {
        this.#title = title;
        this.#author = author;
        this.#isRead = isRead;
    }

    toggleReadStatus() {
        this.#isRead = !this.#isRead;
    }

    describe() {
        return `"${this.#title}" by ${this.#author} [${this.#isRead ? "Read" : "Unread"}]`;
    }

    get info() {
        return {
            title: this.#title,
            author: this.#author,
            isRead: this.#isRead
        };
    }

    static isLibraryItem(obj) {
        return obj instanceof LibraryItem;
    }
}


class Book extends LibraryItem {
    static booksCountCreated = 0;

    #genre;
    constructor(title, author, isRead = false, genre = "Unknown") {
        super(title, author, isRead);
        this.#genre = genre;
        Book.booksCountCreated++;

    }

    describe() {
        return `${super.describe()} - Genre: ${this.#genre}`;
    }

    get genre() {
        return this.#genre;
    }
    static get booksCountCreated() {
        return Book.booksCountCreated;
    }
}

//example
const book1 = new Book("You Don't Know JS Yet", "Kyle Simpson", false, "Programming");
console.log(book1.describe());
const book2 = new Book("JavaScript: The Good Parts", "Douglas Crockford", true, "Programming");
console.log(book2.describe());
const book3 = new Book("Clean Code", "Robert C. Martin", true, "Software Engineering");
console.log(book3.describe());

console.log(Book.booksCountCreated);
