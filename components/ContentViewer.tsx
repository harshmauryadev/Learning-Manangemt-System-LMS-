"use client";

import { useState } from "react";
import { ChapterContent } from "./Sidebar";

export default function ContentViewer({
  content,
}: {
  content: ChapterContent | null;
}) {
  const [tab, setTab] = useState("text");

  if (!content) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-400">
        Select a chapter
      </div>
    );
  }

  return (
    <div className="flex-1 h-screen bg-gray-100 p-6 overflow-y-auto">
      <div className="bg-white p-6 rounded-xl shadow">
        <div className="flex gap-3 mb-6">
          {["text", "image", "video", "pdf"].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 rounded ${
                tab === t
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200"
              }`}
            >
              {t.toUpperCase()}
            </button>
          ))}
        </div>

        {tab === "text" && <p>{content.text}</p>}

        {tab === "image" && content.image && (
          <img src={content.image} className="rounded" />
        )}

        {tab === "video" && content.video && (
          <video controls className="w-full">
            <source src={content.video} />
          </video>
        )}

        {tab === "pdf" && content.pdf && (
          <iframe
            src={content.pdf}
            className="w-full h-[600px]"
          />
        )}
      </div>
    </div>
  );
}