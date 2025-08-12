"use strict";
class Book {
    constructor(id, title, author, stock, status) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.stock = stock;
        this.status = status;
    }
}
class Member {
    constructor(id, name, contact, status) {
        this.id = id;
        this.name = name;
        this.contact = contact;
        this.status = status;
        this.lendedBooks = [];
    }
}
class LendedBook {
    constructor(memberId, bookId, dueDate) {
        this.memberId = memberId;
        this.bookId = bookId;
        this.dueDate = dueDate;
    }
}
class Library {
    constructor() {
        this.books = [];
        this.members = [];
    }
    add(book) {
        this.books.push(book);
        console.log(`Đã thêm sách: ${book.title}`);
    }
    show() {
        this.books.forEach(b => {
            console.log(`ID: ${b.id}, Tiêu đề: ${b.title}, Tác giả: ${b.author}, Số lượng: ${b.stock}, Trạng thái: ${b.status}`);
        });
    }
}
let library = new Library();
let book1 = new Book(1, "Trạng Quỳnh", "Phan Thuận Thành", 100, "có sẵn");
let book2 = new Book(2, "Trạng Quỷnh", "Nguyễn Đình Sơn", 120, "có sẵn");
let book3 = new Book(3, "Cậu bé ", "Nguyễn Đức Anh", 99, "có sẵn");
library.add(book1);
library.add(book2);
library.add(book3);
library.show();
