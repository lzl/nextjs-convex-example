import { preloadQuery } from "convex/nextjs";
import { api } from "@/convex/_generated/api";
import { Chat } from "./chat";
// import { Tasks } from "./tasks";

export default async function Home() {
  // const preloadedTasks = await preloadQuery(api.tasks.get);
  const preloadedMessages = await preloadQuery(api.chat.getMessages);

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      {/* <Tasks preloadedTasks={preloadedTasks} /> */}
      <Chat preloadedMessages={preloadedMessages} />
    </main>
  );
}
