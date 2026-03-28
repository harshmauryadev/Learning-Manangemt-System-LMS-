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
          video: "/videos/light.mp4",
          pdf: "/pdf/light.pdf",
        },
        Electricity: {
          text: "Electricity chapter content.",
          image: "/images/electricity.jpg",
          video: "/videos/electricity.mp4",
          pdf: "/pdf/electricity.pdf",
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
  const [className, setClassName] = useState("");
  const [subject, setSubject] = useState("");
  const [chapter, setChapter] = useState("");

  const boards = Object.keys(data);
  const classes = board ? Object.keys(data[board]) : [];
  const subjects =
    board && className
      ? Object.keys(data[board][className] || {})
      : [];
  const chapters =
    board && className && subject
      ? Object.keys(data[board][className][subject] || {})
      : [];

  const handleChapter = (value: string) => {
    setChapter(value);
    const chapterData =
      data[board][className][subject][value];
    setContent(chapterData);
  };

  return (
    <div className="w-72 bg-white border-r p-5 overflow-y-auto">
      <h2 className="text-xl font-semibold mb-6">Select Course</h2>

      {/* Board */}
      <select
        value={board}
        onChange={(e) => {
          setBoard(e.target.value);
          setClassName("");
          setSubject("");
        }}
        className="w-full border p-2 rounded mb-3"
      >
        <option value="">Select Board</option>
        {boards.map((b) => (
          <option key={b}>{b}</option>
        ))}
      </select>

      {/* Class */}
      <select
        value={className}
        disabled={!board}
        onChange={(e) => {
          setClassName(e.target.value);
          setSubject("");
        }}
        className="w-full border p-2 rounded mb-3"
      >
        <option value="">Select Class</option>
        {classes.map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>

      {/* Subject */}
      <select
        value={subject}
        disabled={!className}
        onChange={(e) => setSubject(e.target.value)}
        className="w-full border p-2 rounded mb-3"
      >
        <option value="">Select Subject</option>
        {subjects.map((s) => (
          <option key={s}>{s}</option>
        ))}
      </select>

      {/* Chapter */}
      <select
        value={chapter}
        disabled={!subject}
        onChange={(e) => handleChapter(e.target.value)}
        className="w-full border p-2 rounded"
      >
        <option value="">Select Chapter</option>
        {chapters.map((ch) => (
          <option key={ch}>{ch}</option>
        ))}
      </select>
    </div>
  );
}