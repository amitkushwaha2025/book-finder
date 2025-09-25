import React from "react";

export default function BookCard({ book, onSelect, favorites, addFavorite, removeFavorite }) {
  const coverUrl = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
    : "https://via.placeholder.com/150x220?text=No+Cover";

  const favorite = favorites.some((b) => b.key === book.key);

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition relative flex flex-col cursor-pointer">
      <img
        src={coverUrl}
        alt={book.title}
        className="w-full h-60 object-cover"
        onClick={() => onSelect(book)}
      />

      <div className="p-4 flex flex-col flex-1">
        <h2 className="text-lg font-bold mb-1 line-clamp-2">{book.title}</h2>
        {book.author_name && (
          <p className="text-gray-700 mb-1 text-sm">{book.author_name.join(", ")}</p>
        )}
        {book.first_publish_year && (
          <p className="text-gray-600 text-sm">Year: {book.first_publish_year}</p>
        )}
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          favorite ? removeFavorite(book) : addFavorite(book);
        }}
        className={`absolute top-2 right-2 text-xl ${
          favorite ? "text-red-500" : "text-gray-400"
        }`}
        title={favorite ? "Remove from Favorites" : "Add to Favorites"}
      >
        {favorite ? "♥" : "♡"}
      </button>
    </div>
  );
}
