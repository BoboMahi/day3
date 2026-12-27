export { };
interface Book {
  title: string;
  author: string;
  year: number;
  available: boolean;
}


const books: Book[] = [
  { title: "Na Drini ćuprija", author: "Ivo Andrić", year: 1945, available: true },
  { title: "Zlatarovo zlato", author: "August Šenoa", year: 1871, available: false },
  { title: "Kiklop", author: "Ranko Marinković", year: 1965, available: true },
  { title: "Ministarstvo boli", author: "Dubravka Ugrešić", year: 2004, available: true },
];
const availableTitles: string[] = books
  .filter(book => book.available === true)
  .map(book => book.title);

console.log("Dostupne knjige: " + availableTitles.join(", "));

const oldTitles: number = books.filter(book => book.year < 1950).length;
console.log("Knjige prije 1950: " + oldTitles)

const sum: number = books.reduce((sum, book) => sum + book.year, 0);
const avg: number = Math.round(sum / books.length);

console.log("Prosječna godina: " + avg);


const oldest: Book = books.reduce(
  (oldest, book) => book.year < oldest.year ? book : oldest,
  books[0]);
console.log(`Najstarija: ${oldest.title} (${oldest.author}, ${oldest.year})`);