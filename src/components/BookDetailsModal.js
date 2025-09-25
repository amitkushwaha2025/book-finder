import React, { useEffect, useState } from "react";

export default function BookDetailsModal({ book, onClose }) {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!book) return;

    const fetchDetails = async () => {
      try {
        const workId = book.key;
        const res = await fetch(`https://openlibrary.org${workId}.json`);
        const data = await res.json();
        setDetails(data);
      } catch (err) {
        console.error("Error fetching book details:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [book]);

  if (!book) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-600 hover:text-black text-xl"
        >
          ✕
        </button>

        {loading ? (
          <p className="text-center mt-6">Loading details...</p>
        ) : (
          <>
            <h2 className="text-2xl font-bold mb-2">{book.title}</h2>
            {book.author_name && (
              <p className="mb-2">
                <span className="font-semibold">Author:</span> {book.author_name.join(", ")}
              </p>
            )}
            {book.first_publish_year && (
              <p className="mb-2">
                <span className="font-semibold">First Published:</span> {book.first_publish_year}
              </p>
            )}
            {details?.subjects && (
              <p className="mb-2">
                <span className="font-semibold">Subjects:</span> {details.subjects.slice(0, 10).join(", ")}
              </p>
            )}
            {details?.description && (
              <p className="mb-4 text-gray-700">
                <span className="font-semibold">Description:</span>{" "}
                {typeof details.description === "string"
                  ? details.description
                  : details.description.value}
              </p>
            )}
            <a
              href={`https://openlibrary.org${book.key}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
            >
              View on Open Library
            </a>
          </>
        )}
      </div>
    </div>
  );
}
