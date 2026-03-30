"use client";

import { useState } from "react";

export type ChapterContent = {
  text: string;
  image?: string;
  video?: string;
  pdf?: string;
};

type LMSData = Record<
  string,
  Record<string, Record<string, Record<string, ChapterContent>>>
>;

const data: LMSData = {
  CBSE: {
    "Class 10": {
      Science: {
        Light: {
          text: "Light is a form of energy.",
          image: "/images/light.jpg",
        },
        Electricity: {
          text: "Electricity chapter content.",
        },
      },
      Math: {
        Trigonometry: {
          text: "Trigonometry chapter.",
        },
      },
    },
    "Class 9": {
      Science: {
        Motion: {
          text: "Motion chapter.",
        },
      },
    },
  },
  ICSE: {
    "Class 10": {
      Physics: {
        Refraction: {
          text: "Refraction of light.",
        },
      },
    },
  },
};

export default function Sidebar({
  setContent,
}: {
  setContent: (content: ChapterContent) => void;
}) {
  const [board, setBoard] = useState("");
  const [openClass, setOpenClass] = useState<string | null>(null);
  const [openSubject, setOpenSubject] = useState<string | null>(null);
  const [activeChapter, setActiveChapter] = useState<string | null>(null);

  const boards = Object.keys(data);
  const classes = board ? data[board] : null;

  return (
   <div className="w-[280px] shrink-0 border-r bg-white h-screen overflow-y-auto p-4">

      <h2 className="text-xl font-semibold mb-5">Courses</h2>

      {/* Board Select */}
      <select
        value={board}
        onChange={(e) => {
          setBoard(e.target.value);
          setOpenClass(null);
          setOpenSubject(null);
        }}
        className="w-full border p-2 rounded mb-6 focus:ring-2 focus:ring-blue-400"
      >
        <option value="">Select Board</option>
        {boards.map((b) => (
          <option key={b}>{b}</option>
        ))}
      </select>

      {/* Accordion */}
      {classes &&
        Object.entries(classes).map(([className, subjects]) => (
          <div key={className} className="mb-3">
            {/* Class */}
            <button
              onClick={() =>
                setOpenClass(
                  openClass === className ? null : className
                )
              }
              className="w-full text-left p-3 bg-gray-100 rounded-lg font-medium hover:bg-gray-200 transition"
            >
              {className}
            </button>

            <div
              className={`overflow-hidden transition-all duration-300 ${
                openClass === className ? "max-h-96" : "max-h-0"
              }`}
            >
              <div className="ml-3 mt-2">
                {Object.entries(subjects).map(
                  ([subject, chapters]) => (
                    <div key={subject} className="mb-2">
                      {/* Subject */}
                      <button
                        onClick={() =>
                          setOpenSubject(
                            openSubject === subject
                              ? null
                              : subject
                          )
                        }
                        className="w-full text-left p-2 bg-gray-50 rounded hover:bg-gray-100 transition"
                      >
                        {subject}
                      </button>

                      <div
                        className={`overflow-hidden transition-all duration-300 ${
                          openSubject === subject
                            ? "max-h-60"
                            : "max-h-0"
                        }`}
                      >
                        <ul className="ml-4 mt-2">
                          {Object.entries(chapters).map(
                            ([chapter, content]) => (
                              <li
                                key={chapter}
                                onClick={() => {
                                  setContent(content);
                                  setActiveChapter(chapter);
                                }}
                                className={`cursor-pointer p-2 rounded transition ${
                                  activeChapter === chapter
                                    ? "bg-blue-500 text-white"
                                    : "hover:bg-gray-200"
                                }`}
                              >
                                {chapter}
                              </li>
                            )
                          )}
                        </ul>
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        ))}
    </div>
  );
}