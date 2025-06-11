

### **Capstone Project: Library Book Tracker**

---

### **Project Description**

This project focuses just on **books** with type-safe operations:
1. **Add a Book.**
2. **List Books.**
3. **Update Book Status.**
4. **Remove a Book.**

---

### **Typescript Concepts Covered**

1. **Basic Types**: String, number, boolean, arrays.
2. **Interfaces**: Model the structure of a book.
3. **Enums**: Define book statuses (available, borrowed).
4. **Classes**: Encapsulate operations inside a `Library` class.
5. **Generics**: Make reusable utility functions.
6. **Modules**: Organize the project into logical files.

---

---

### **Project Setup**

#### Step 1: Initialize TypeScript Project
```bash
npm init -y
npm install typescript --save-dev
npx tsc --init
```

---

#### Step 2: Project Structure

```plaintext
src/
├── enums/
│   └── BookStatus.ts       // Enum for book availability
├── models/
│   └── Book.ts             // Interface for Book
├── services/
│   └── LibraryService.ts   // Class to manage library operations
├── utils/
│   └── generateId.ts       // Utility for generating IDs
└── app.ts                  // Entry point
```

---

### **Step-by-Step Implementation**

#### Step 1: Enum for Book Status

In `src/enums/BookStatus.ts`:
```typescript
export enum BookStatus {
  Available = "Available",
  Borrowed = "Borrowed",
}
```

---

#### Step 2: Interface for Book

In `src/models/Book.ts`:
```typescript
import { BookStatus } from "../enums/BookStatus";

export interface Book {
  id: string;         // Unique book ID
  title: string;      // Title of the book
  author: string;     // Author name
  status: BookStatus; // Status of the book (available/borrowed)
}
```

---

#### Step 3: Utility for Generating IDs

In `src/utils/generateId.ts`:
```typescript
export const generateId = (): string => crypto.randomUUID();
```

---

#### Step 4: Library Service Class

In `src/services/LibraryService.ts`:
```typescript
import { Book } from "../models/Book";
import { BookStatus } from "../enums/BookStatus";

export class LibraryService {
  private books: Book[] = []; // Book storage

  // Add a New Book
  addBook(title: string, author: string): string {
    const newBook: Book = {
      id: crypto.randomUUID(),
      title,
      author,
      status: BookStatus.Available,
    };
    this.books.push(newBook);
    console.log(`Added book: ${newBook.title}`);
    return newBook.id; // Return ID
  }

  // List All Books
  listBooks(): void {
    console.log("All Books:");
    this.books.forEach((book) =>
      console.log(`ID: ${book.id}, Title: ${book.title}, Status: ${book.status}`)
    );
  }

  // Update Book Status
  updateStatus(bookId: string, status: BookStatus): void {
    const book = this.books.find((b) => b.id === bookId);
    if (!book) {
      console.log(`Book with ID ${bookId} not found.`);
      return;
    }
    book.status = status;
    console.log(`Updated book "${book.title}" to status: ${status}`);
  }

  // Remove a Book
  removeBook(bookId: string): void {
    const initialCount = this.books.length;
    this.books = this.books.filter((b) => b.id !== bookId);

    if (initialCount === this.books.length) {
      console.log(`Book with ID ${bookId} not found.`);
      return;
    }

    console.log(`Removed book with ID: ${bookId}`);
  }
}
```

---

#### Step 5: Entry Point for the App

In `src/app.ts`:
```typescript
import { LibraryService } from "./services/LibraryService";
import { BookStatus } from "./enums/BookStatus";

const library = new LibraryService();

// Add Books
const book1Id = library.addBook("The Great Gatsby", "F. Scott Fitzgerald");
const book2Id = library.addBook("1984", "George Orwell");

// List Books
library.listBooks();

// Borrow a Book
library.updateStatus(book1Id, BookStatus.Borrowed);
library.listBooks();

// Remove a Book
library.removeBook(book2Id);
library.listBooks();
```

---

### **How to Run**

1. Execute the program:
   ```bash
   npx ts-node src/app.ts
   ```
2. Expected Output:
```plaintext
Added book: The Great Gatsby
Added book: 1984
All Books:
ID: <generated-id-1>, Title: The Great Gatsby, Status: Available
ID: <generated-id-2>, Title: 1984, Status: Available
Updated book "The Great Gatsby" to status: Borrowed
All Books:
ID: <generated-id-1>, Title: The Great Gatsby, Status: Borrowed
ID: <generated-id-2>, Title: 1984, Status: Available
Removed book with ID: <generated-id-2>
All Books:
ID: <generated-id-1>, Title: The Great Gatsby, Status: Borrowed
```

---

### ** This Covers TypeScript Concepts**

1. **Basic Types**:
   - `string`, `array`, and `boolean` used in `Book` interface and logic.

2. **Interfaces**:
   - `Book` model interface ensures consistent data structure.

3. **Enums**:
   - `BookStatus` enum simplifies representing book states.

4. **Classes**:
   - `LibraryService` encapsulates all book operations.

5. **Modules**:
   - Organized into `models`, `enums`, and `services`.

6. **Generics** (Optional):
   - Introduce a helper function for reusable utilities later, e.g., filtering books.

7. **Object-Oriented Thinking**:
   - Encapsulation in the `LibraryService` class ensures modular functionality.

---

### **Possible Extensions (If Needed)**

If you want to include more TypeScript concepts later:
1. **Generics**:
   - Add a generic filter method to filter books by any field (e.g., author name).

2. **Advanced Types**:
   - Use Union or Intersection Types for advanced filtering logic.

---

This **Mini Library Tracker** should give you a solid understanding of **TypeScript fundamentals** while being compact and easy to implement. Let me know if you need clarification or additional features! 🚀