import React, { useState, useEffect } from "react";
import BookCard from "./components/BookCard";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import SearchFilters from "./components/SearchFilters";
import Pagination from "./components/Pagination";
import BookDetailsModal from "./components/BookDetailsModal";

export default function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  const [authorFilter, setAuthorFilter] = useState("");
  const [recentFilter, setRecentFilter] = useState("all");
  const [languageFilter, setLanguageFilter] = useState("all");

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  const [selectedBook, setSelectedBook] = useState(null);

  // Favorites / My Library
  const [favorites, setFavorites] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);

  // Load favorites from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("favorites");
    if (saved) setFavorites(JSON.parse(saved));
    fetchRandomBooks();
  }, []);

  // Fetch random books for Home
  const fetchRandomBooks = async () => {
    setLoading(true);
    try {
      const titles = [
        "Harry Potter",
        "Lord of the Rings",
        "The Hobbit",
        "Pride and Prejudice",
        "To Kill a Mockingbird",
        "1984",
      ];
      const randomTitle = titles[Math.floor(Math.random() * titles.length)];
      const res = await fetch(
        `https://openlibrary.org/search.json?title=${encodeURIComponent(randomTitle)}`
      );
      const data = await res.json();
      setBooks(data.docs.slice(0, 50));
      setCurrentPage(1);
    } catch (err) {
      console.error(err);
      setBooks([]);
    } finally {
      setLoading(false);
    }
  };

  // Search books
  const searchBooks = async (e) => {
    e.preventDefault();
    if (!query.trim() && !authorFilter.trim()) return;

    setLoading(true);
    setCurrentPage(1);
    try {
      const params = new URLSearchParams();
      if (query.trim()) params.append("title", query);
      if (authorFilter.trim()) params.append("author", authorFilter);

      const res = await fetch(
        `https://openlibrary.org/search.json?${params.toString()}`
      );
      const data = await res.json();
      setBooks(data.docs.slice(0, 100));
    } catch (err) {
      console.error(err);
      setBooks([]);
    } finally {
      setLoading(false);
    }
  };

  // Filter books
  const filteredBooks = books.filter((book) => {
    const currentYear = new Date().getFullYear();

    const matchesAuthor = authorFilter
      ? book.author_name?.some((a) =>
          a.toLowerCase().includes(authorFilter.toLowerCase())
        )
      : true;

    const matchesRecent =
      recentFilter === "all"
        ? true
        : (book.first_publish_year || 0) >= currentYear - Number(recentFilter);

    const matchesLanguage =
      languageFilter === "all"
        ? true
        : languageFilter === "other"
        ? book.language &&
          !["eng", "hin", "urd", "spa", "fre"].some((l) =>
            book.language.includes(l)
          )
        : book.language?.includes(languageFilter);

    return matchesAuthor && matchesRecent && matchesLanguage;
  });

  // Pagination
  const totalPages = Math.ceil(filteredBooks.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentBooks = filteredBooks.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setLoading(true);
    setTimeout(() => {
      setCurrentPage(page);
      setLoading(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 300);
  };

  // Favorites management
  const addFavorite = (book) => {
    const exists = favorites.some((b) => b.key === book.key);
    if (!exists) {
      const updated = [...favorites, book];
      setFavorites(updated);
      localStorage.setItem("favorites", JSON.stringify(updated));
    }
  };

  const removeFavorite = (book) => {
    const updated = favorites.filter((b) => b.key !== book.key);
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  const isFavorite = (book) => favorites.some((b) => b.key === book.key);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar with Home & My Library */}
      <Navbar
        onHome={() => {
          setQuery("");
          setAuthorFilter("");
          setRecentFilter("all");
          setLanguageFilter("all");
          setShowFavorites(false);
          fetchRandomBooks();
        }}
        onFavorites={() => setShowFavorites(true)}
      />

      <div className="p-4 md:p-6 flex flex-col items-center relative">
        {!showFavorites && (
          <SearchFilters
            query={query}
            setQuery={setQuery}
            authorFilter={authorFilter}
            setAuthorFilter={setAuthorFilter}
            recentFilter={recentFilter}
            setRecentFilter={setRecentFilter}
            languageFilter={languageFilter}
            setLanguageFilter={setLanguageFilter}
            onSearch={searchBooks}
          />
        )}

        {loading && <Loader />}

        {/* Conditional Rendering */}
        {showFavorites ? (
          <div className="w-full max-w-6xl mt-6">
            <h2 className="text-2xl font-bold mb-4">My Library</h2>

            {favorites.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {favorites.map((book) => (
                  <BookCard
                    key={book.key}
                    book={book}
                    onSelect={setSelectedBook}
                    favorites={favorites}
                    addFavorite={addFavorite}
                    removeFavorite={removeFavorite}
                  />
                ))}
              </div>
            ) : (
              <p className="text-gray-600 text-center">
                You have no favorite books yet.
              </p>
            )}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-6xl">
              {!loading &&
                currentBooks.map((book) => (
                  <BookCard
                    key={book.key}
                    book={book}
                    onSelect={setSelectedBook}
                    favorites={favorites}
                    addFavorite={addFavorite}
                    removeFavorite={removeFavorite}
                  />
                ))}
            </div>

            {!loading && books.length > 0 && filteredBooks.length === 0 && (
              <p className="text-gray-600 mt-6 text-center">
                No books match your filters. Try clearing some filters or
                searching another title.
              </p>
            )}

            {!loading && totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            )}
          </>
        )}
      </div>

      {/* Book Details Modal */}
      {selectedBook && (
        <BookDetailsModal
          book={selectedBook}
          onClose={() => setSelectedBook(null)}
        />
      )}
    </div>
  );
}
