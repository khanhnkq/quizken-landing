"use client";

import { useEffect, useState } from "react";
import {
  fetchPublicQuizzesClient,
  type PublicQuizSummary,
} from "@/lib/publicQuizzes";
import { KhoDeExplorer } from "@/components/kho-de/KhoDeExplorer";

export function KhoDeLiveExplorer({
  initialQuizzes,
}: {
  initialQuizzes: PublicQuizSummary[];
}) {
  const [quizzes, setQuizzes] = useState<PublicQuizSummary[]>(initialQuizzes);

  useEffect(() => {
    const controller = new AbortController();
    fetchPublicQuizzesClient(60, controller.signal).then((fresh) => {
      if (fresh && fresh.length > 0 && !controller.signal.aborted) {
        setQuizzes(fresh);
      }
    });
    return () => controller.abort();
  }, []);

  return <KhoDeExplorer quizzes={quizzes} />;
}
