import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import avatar from "../assets/avatar.png";

function mockBotReply(userText) {
  const text = userText.toLowerCase();
  if (text.includes("price") || text.includes("cost")) {
    return "Pricing depends on location and features — do you have a budget in mind?";
  }
  if (text.includes("vr") || text.includes("3d") || text.includes("tour")) {
    return "We support 360° tours and VR previews — would you like to open a sample listing?";
  }
  if (text.includes("hello") || text.includes("hi")) {
    return "Hi! Describe what you're looking for and I'll find matching homes.";
  }
  return `Got it — "${userText}". Tell me one more detail (location, beds, or style).`;
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState(() => {
    try {
      const raw = localStorage.getItem("imagine_chat_messages");
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  });
  const [userAvatarUrl, setUserAvatarUrl] = useState(avatar);
  const listRef = useRef(null);

  useEffect(() => {
    localStorage.setItem("imagine_chat_messages", JSON.stringify(messages));
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages]);

  useEffect(() => {
    // Prefer a photorealistic image if placed in the public folder.
    const candidate = "/user-photo.png";
    const img = new Image();
    img.onload = () => setUserAvatarUrl(candidate);
    img.onerror = () => {
      /* keep SVG fallback */
    };
    img.src = candidate;
  }, []);

  function sendMessage() {
    const text = input.trim();
    if (!text) return;
    const userMsg = { id: Date.now(), who: "user", text };
    setMessages((m) => [...m, userMsg]);
    setInput("");

    setTimeout(() => {
      const reply = { id: Date.now() + 1, who: "bot", text: mockBotReply(text) };
      setMessages((m) => [...m, reply]);
    }, 700 + Math.random() * 600);
  }

  function handleKey(e) {
    if (e.key === "Enter") sendMessage();
  }

  return (
    <div className="fixed right-6 bottom-6 z-50">
      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex items-end">
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="mr-4 w-[320px] max-w-[90vw] rounded-2xl bg-white/95 shadow-2xl backdrop-blur"
          >
            <div className="flex items-center justify-between rounded-t-2xl bg-amber-500/10 p-3">
              <div className="flex items-center gap-2 font-semibold text-slate-900">
                <MessageCircle className="h-5 w-5 text-amber-600" /> Ask her
              </div>
              <button
                className="rounded-md p-1 text-slate-700 hover:bg-slate-100"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
              >
                <X />
              </button>
            </div>

            <div ref={listRef} className="max-h-72 overflow-auto p-3 space-y-3 text-sm">
              {messages.length === 0 && (
                <div className="text-center text-slate-500">Say hi — ask about homes, tours, or pricing.</div>
              )}
              {messages.map((m) => (
                <div key={m.id} className={m.who === "user" ? "text-right" : "text-left"}>
                  {m.who === "bot" ? (
                    <div className="flex items-start gap-2">
                      <img src={avatar} alt="bot" className="h-8 w-8 flex-shrink-0 rounded-full" />
                      <div className="inline-block max-w-[80%] break-words rounded-xl px-3 py-2 text-sm bg-slate-100 text-slate-900">
                        {m.text}
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-end justify-end gap-2">
                      <div className="inline-block max-w-[80%] break-words rounded-xl px-3 py-2 text-sm bg-amber-300/80 text-slate-900">
                        {m.text}
                      </div>
                      <img src={userAvatarUrl} alt="you" className="h-8 w-8 flex-shrink-0 rounded-full object-cover" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="flex gap-2 p-3">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKey}
                className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm shadow-sm focus:outline-none"
                placeholder="Ask her about homes, tours, or budgets"
                aria-label="Chat input"
              />
              <button
                onClick={sendMessage}
                className="rounded-lg bg-amber-500 px-3 py-2 text-sm font-semibold text-white shadow"
              >
                Send
              </button>
            </div>
          </motion.div>
        )}

        <button
          onClick={() => setOpen((s) => !s)}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-500 text-white shadow-xl"
          aria-label="Open chat"
        >
          <MessageCircle className="h-6 w-6" />
        </button>
      </motion.div>
    </div>
  );
}
