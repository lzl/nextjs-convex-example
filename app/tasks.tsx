"use client";

import { type Preloaded, usePreloadedQuery } from "convex/react";
import type { api } from "@/convex/_generated/api";

export function Tasks(props: {
  preloadedTasks: Preloaded<typeof api.tasks.get>;
}) {
  const tasks = usePreloadedQuery(props.preloadedTasks);
  return (
    <div>
      {tasks?.map(({ _id, text, isCompleted }) => (
        <div key={_id}>
          <span
            style={{ textDecoration: isCompleted ? "line-through" : "none" }}
          >
            {text}
          </span>
          {isCompleted && " ✓"}
        </div>
      ))}
    </div>
  );
}
