"use client";

import { useState } from "react";
import Sidebar, { ChapterContent } from "../../../components/Sidebar";
import ContentViewer from "../../../components/ContentViewer";

export default function Dashboard() {
  const [content, setContent] = useState<ChapterContent | null>(null);

  return (
    
    <div className="flex h-screen">
      {/* Sidebar */}
      <Sidebar setContent={setContent} />

      {/* Content Area */}
      <ContentViewer content={content} />
    </div>
  );
}