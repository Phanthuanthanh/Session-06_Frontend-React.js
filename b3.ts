abstract class Animal {
  // Abstract method: không có thân hàm
  abstract makeSound(): void;

  // Method thường: có thân hàm
  move(): void {
    console.log("kkk");
  }
}
// Abstract method: Khi lớp cha chưa biết cách làm, muốn lớp con tự viết

// Method thường: Khi lớp cha biết cách làm và lớp con có thể dùng lại











