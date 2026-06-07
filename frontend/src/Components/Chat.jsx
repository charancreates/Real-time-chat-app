import { useEffect, useState } from "react";
import socket from "../socket";

export function Chat() {
  const [rooms, setRooms] = useState(["global", "the best"]);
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
      setMessages(data.map((m) => m.text).reverse());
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
    socket.emit("join", r);
  }
  function sendMessage() {
    socket.emit("message", { text: message, room: currentRoom });
    setMessage("");
  }
  return (
    <div className="flex h-screen">
      <div className="w-1/6 border-r border-gray-500 p-2">
        {rooms.map((r, i) => (
          <div
            onClick={() => joinRoom(r)}
            key={i}
            className="cursor-pointer rounded p-2 hover:bg-gray-200 hover:text-black"
          >
            {r}
          </div>
        ))}
      </div>

      <div className="flex flex-1 flex-col justify-between border-r border-gray-500 p-2">
        <div className="border-b border-gray-500 text-xl text-gray-400">
          {currentRoom}
        </div>
        <div className="flex-1 overflow-y-auto">
          {messages.map((message, i) => (
            <div
              key={i}
              className="m-2 w-fit rounded-t-xl rounded-r-xl bg-amber-500 p-1 px-3"
            >
              {message}
            </div>
          ))}
        </div>
        <div className="flex gap-2 pt-2">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="flex-1 rounded border p-1"
            placeholder="message..."
          />
          <button
            onClick={sendMessage}
            className="rounded bg-blue-500 px-3 text-white"
          >
            Send
          </button>
        </div>
      </div>
      <div className="w-1/6 p-2">
        🟢Online
        {onlineUsers.map((u, i) => (
          <p key={i}>{u.username}</p>
        ))}
      </div>
    </div>
  );
}
