"use client";

import { useState } from "react";
import ContentViewer from "../../../components/ContentViewer";
import Sidebar, { ChapterContent } from "../../../components/Sidebar";

export default function Dashboard() {
  const [content, setContent] = useState<ChapterContent | null>(null);

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar setContent={setContent} />
      <ContentViewer content={content} />
    </div>
  );
}