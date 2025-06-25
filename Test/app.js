//Criando um objeto

/*let bootTitle = "Atomic Habits";
let bookAutor = "James Clear";
let bookPages = 306;

const book = {
     bootTitle: "Atomic Habits",
     bookAutor: "James Clear",
     bookPages: 306,
     bookChapters:{
          chap1: "Fundamentals",
          chap2: "1st law"
     },
     printBook: function (){
          console.log("printing...")
     }
}*/

/*console.log(book);
book.printBook();
*/

//Criando factory
function createBook(title, author, pages){
     const book = {
          bootTitle:  title,
          bookAutor: author,
          bookPages: pages,
          printBook: function (){
               console.log("printing...")
          }
     }
     return book;
}
const book1 = createBook('Atomic', 'James', 306);
const book2 = createBook('Think', 'Napolean', 406);
console.log(book1);
console.log(book2);

book1.color = "White";

console.log(book1);