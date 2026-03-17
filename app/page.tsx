"use client";
import { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");
  const [response, setResponse] = useState("");

  const sendMessage = async () => {
    const res = await fetch("/api/ai", {
      method: "POST",
      body: JSON.stringify({ message: input }),
    });

    const data = await res.json();
    setResponse(JSON.stringify(data));
  };

  return (
    <main className="p-10">
      <input
        className="border p-2 w-full"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button
        onClick={sendMessage}
        className="mt-4 bg-orange-500 text-white px-4 py-2"
      >
        Küldés
      </button>

      <pre className="mt-6">{response}</pre>
    </main>
  );
}