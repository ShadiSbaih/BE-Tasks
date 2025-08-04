// 1.Object Literal
const book1 = {
  title: "You Don't Know JS Yet",
  author: "Kyle Simpson",
  isRead: false,
  toggleReadStatus() {
    this.isRead = !this.isRead;
  },
  describe() {
    return `📖 "${this.title}" by ${this.author} [${this.isRead ? "Read" : "Unread"}]`;
  }
};

//example
console.log(book1.describe());

// 2.Factory Function
function createBook(title, author, isRead = false) {
  return {
    title,
    author,
    isRead,
    toggleReadStatus() {
      this.isRead = !this.isRead;
    },
    describe() {
      return `📖 "${this.title}" by ${this.author} [${this.isRead ? "Read" : "Unread"}]`;
    }
  };
}

//example
const book2 = createBook("You Don't Know JS Yet", "Kyle Simpson");

// 3.Constructor Function
function Book(title, author, isRead = false) {
  this.title = title;
  this.author = author;
  this.isRead = isRead;
}

Book.prototype.toggleReadStatus = function () {
  this.isRead = !this.isRead;
};

Book.prototype.describe = function () {
  return `📖 "${this.title}" by ${this.author} [${this.isRead ? "Read" : "Unread"}]`;
};

//example
const book3 = new Book("You Don’t Know JS", "Kyle Simpson");

// 4.Class Syntax
class BookClass {
  constructor(title, author, isRead = false) {
    this.title = title;
    this.author = author;
    this.isRead = isRead;
  }

  toggleReadStatus() {
    this.isRead = !this.isRead;
  }

  describe() {
    return `📖 "${this.title}" by ${this.author} [${this.isRead ? "Read" : "Unread"}]`;
  }
}

//example
const book4 = new BookClass("You Don’t Know JS", "Kyle Simpson");
