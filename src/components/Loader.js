import React from "react";

export default function Loader() {
  return (
    <div className="fixed inset-0 flex justify-center items-center bg-white/70 z-50">
      <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-indigo-600"></div>
    </div>
  );
}
