"use client";

import {
  type Preloaded,
  useMutation,
  usePreloadedQuery,
  // useQuery,
} from "convex/react";
import { useState } from "react";
import { api } from "@/convex/_generated/api";

const NAME = "John Doe";

export function Chat(props: {
  preloadedMessages: Preloaded<typeof api.chat.getMessages>;
}) {
  // const messages = useQuery(api.chat.getMessages);
  const messages = usePreloadedQuery(props.preloadedMessages);
  const sendMessage = useMutation(api.chat.sendMessage);

  const [newMessageText, setNewMessageText] = useState("");

  return (
    <div>
      <header>
        <h1>Convex Chat</h1>
        <p>
          Connected as <strong>{NAME}</strong>
        </p>
      </header>
      {messages?.map((message) => (
        <article key={message._id}>
          <div>{message.user}</div>

          <p>{message.body}</p>
        </article>
      ))}
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          await sendMessage({ user: NAME, body: newMessageText });
          setNewMessageText("");
        }}
      >
        <input
          value={newMessageText}
          onChange={async (e) => {
            const text = e.target.value;
            setNewMessageText(text);
          }}
          placeholder="Write a message…"
        />
        <button type="submit" disabled={!newMessageText}>
          Send
        </button>
      </form>
    </div>
  );
}
