import { useEffect, useState } from "react";
import socket from "../socket";
import { jwtDecode } from "jwt-decode";

export function Chat() {
  const token = localStorage.getItem("token");
  const loggedInUser = jwtDecode(token).username;
  const [rooms, setRooms] = useState([
    "global",
    "the best",
    "creative thinkers",
  ]);
  const [currentRoom, setCurrentRoom] = useState("global");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [onlineUsers, setOnlineUsers] = useState([]);

  useEffect(() => {
    socket.emit("join", "global");
    socket.on("connect", () => {
      console.log("Connected with ID:", socket.id);
    });
    socket.on("history", (data) => {
      setMessages(
        data.map((m) => ({ text: m.text, username: m.user?.name })).reverse(),
      );
    });
    socket.on("message", (data) => {
      setMessages((prev) => [...prev, data]);
    });
    socket.on("onlineUsers", (data) => {
      setOnlineUsers(data);
    });
    return () => {
      socket.off("connect");
      socket.off("history");
      socket.off("onlineUsers");
      socket.off("message");
    };
  }, []);

  function joinRoom(r) {
    console.log("joining room: ", r);
    setCurrentRoom(r);
    setMessages([]);
    socket.emit("join", r);
  }

  function sendMessage() {
    if (!message.trim()) return;

    socket.emit("message", { text: message, room: currentRoom });
    setMessage("");
  }

  return (
    <div className="flex h-screen bg-gray-900 font-sans text-gray-100">
      <div className="flex w-1/6 flex-col gap-2 border-r border-gray-700 p-4">
        <div className="mb-2 font-bold text-gray-400">Rooms</div>
        {rooms.map((r, i) => (
          <div
            onClick={() => joinRoom(r)}
            key={i}
            className={`cursor-pointer rounded p-2 transition-colors ${
              currentRoom === r
                ? "bg-gray-700 font-bold"
                : "text-gray-300 hover:bg-gray-800"
            }`}
          >
            # {r}
          </div>
        ))}
      </div>

      <div className="flex flex-1 flex-col justify-between border-r border-gray-700">
        <div className="border-b border-gray-700 bg-gray-800/50 p-4 text-xl font-bold">
          # {currentRoom}
        </div>

        <div className="flex flex-1 flex-col gap-3 overflow-y-auto p-4">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex w-full ${
                msg.username === loggedInUser ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-md rounded-lg p-2 px-4 ${
                  msg.username === loggedInUser
                    ? "rounded-br-none bg-blue-600 text-white"
                    : "rounded-bl-none bg-gray-700 text-gray-100"
                }`}
              >
                <p className="mb-1 text-xs font-semibold text-blue-200">
                  {msg.username}
                </p>
                <p className="break-words">{msg.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-2 border-t border-gray-700 bg-gray-800/30 p-4">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            className="flex-1 rounded-md border border-gray-600 bg-gray-800 p-2 text-white outline-none focus:border-blue-500"
            placeholder="Type a message..."
          />
          <button
            onClick={sendMessage}
            className="rounded-md bg-blue-600 px-4 py-2 font-bold text-white transition-colors hover:bg-blue-700"
          >
            Send
          </button>
        </div>
      </div>

      <div className="flex w-1/6 flex-col gap-2 p-4">
        <div className="mb-2 flex items-center gap-2 font-bold text-gray-400">
          <span className="h-2 w-2 rounded-full bg-green-500"></span>
          Online
        </div>
        {onlineUsers.map((u, i) => (
          <p
            key={i}
            className="cursor-default rounded p-2 text-gray-300 hover:bg-gray-800"
          >
            {u.username}
          </p>
        ))}
      </div>
    </div>
  );
}
