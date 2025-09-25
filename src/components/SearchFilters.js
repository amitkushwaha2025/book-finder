import React, { useState } from "react";

export default function SearchFilters({
  query,
  setQuery,
  authorFilter,
  setAuthorFilter,
  recentFilter,
  setRecentFilter,
  languageFilter,
  setLanguageFilter,
  onSearch,
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full max-w-6xl mb-6">
      <button
        type="button"
        className="md:hidden bg-indigo-600 text-white px-4 py-2 rounded mb-2 w-full text-left"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? "Hide Filters ▲" : "Show Filters ▼"}
      </button>

      <form
        onSubmit={onSearch}
        className={`flex flex-wrap gap-2 items-center overflow-x-auto py-2 px-2 ${isOpen ? "block" : "hidden md:flex"}`}
      >
        <input
          type="text"
          className="flex-1 min-w-[120px] border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
          placeholder="Search by title..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <input
          type="text"
          className="flex-1 min-w-[120px] border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
          placeholder="Search by author..."
          value={authorFilter}
          onChange={(e) => setAuthorFilter(e.target.value)}
        />
        <select
          value={recentFilter}
          onChange={(e) => setRecentFilter(e.target.value)}
          className="flex-shrink-0 w-40 border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
        >
          <option value="all">All Years</option>
          <option value="5">Last 5 Years</option>
          <option value="10">Last 10 Years</option>
          <option value="15">Last 15 Years</option>
          <option value="20">Last 20 Years</option>
          <option value="25">Last 25 Years</option>
        </select>
        <select
          value={languageFilter}
          onChange={(e) => setLanguageFilter(e.target.value)}
          className="flex-shrink-0 w-40 border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
        >
          <option value="all">All Languages</option>
          <option value="eng">English</option>
          <option value="hin">Hindi</option>
          <option value="urd">Urdu</option>
          <option value="spa">Spanish</option>
          <option value="fre">French</option>
          <option value="other">Other</option>
        </select>
        <button
          type="submit"
          className="flex-shrink-0 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
        >
          Search
        </button>
      </form>
    </div>
  );
}
