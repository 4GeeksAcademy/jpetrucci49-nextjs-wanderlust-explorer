"use client";

import { useEffect } from "react";

interface ExperienceDetailTitleProps {
  title: string;
}

export function ExperienceDetailTitle({ title }: ExperienceDetailTitleProps) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${title} | Wanderlust Explorer`;

    return () => {
      document.title = previousTitle;
    };
  }, [title]);

  return null;
}
