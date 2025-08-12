class Book {
  constructor(
    public id: number,
    public title: string,
    public author: string,
    public stock: number,
    public status: string 
  ) {}
}
class Member {
  public lendedBooks: LendedBook[] = [];

  constructor(
    public id: number,
    public name: string,
    public contact: string,
    public status: string 
  ) {}
}
class LendedBook {
  constructor(
    public memberId: number,
    public bookId: number,
    public dueDate: Date
  ) {}
}
class Library {
  public books: Book[] = [];
  public members: Member[] = [];

  add(book: Book): void {
    this.books.push(book);
    console.log(`Đã thêm sách: ${book.title}`);
  }

  show(): void {
    this.books.forEach(b => {
      console.log(
        `ID: ${b.id}, Tiêu đề: ${b.title}, Tác giả: ${b.author}, Số lượng: ${b.stock}, Trạng thái: ${b.status}`
      );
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
