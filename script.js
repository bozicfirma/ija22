let books = [];

function addBook(title, author) {
    let book = {
        title: title.trim(),
        author: author.trim()
    };

    if (book.title.length > 0 && book.author.length > 0) {
        books.push(book);
        return true;
    } else {
        return false;
    }
}

function renderBooks() {
    let list = document.getElementById("bookList");
    list.innerHTML = "";

    for (let i = 0; i < books.length; i++) {
        let li = document.createElement("li");
        li.textContent = books[i].title.toUpperCase() + " — " + books[i].author;

        li.addEventListener("click", function() {
            books.splice(i, 1);
            renderBooks();
        });

        list.appendChild(li);
    }
}

document.getElementById("bookForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let title = document.getElementById("title").value;
    let author = document.getElementById("author").value;

    if (addBook(title, author)) {
        renderBooks();
        document.getElementById("bookForm").reset();
    } else {
        alert("Unesite ispravan naslov i autora!");
    }
});

document.body.addEventListener("click", function() {
    document.querySelector("footer").style.color = "red";
});

function getAllTitles() {
    let titles = "";
    for (let i = 0; i < books.length; i++) {
        if (i > 0) titles += ", ";
        titles += books[i].title;
    }
    return titles;
}
