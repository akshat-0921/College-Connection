import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { Send } from 'lucide-react';

export default function LiveChat({ socket, sessionId }) {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const { user } = useAuth();
  const chatEndRef = useRef(null);

  // Effect to scroll to the bottom of the chat on new messages
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Effect to listen for incoming messages from the server
  useEffect(() => {
    if (!socket) return;

    const handleReceiveMessage = (message) => {
      setMessages((prevMessages) => [...prevMessages, message]);
    };

    socket.on('livechat:receive_message', handleReceiveMessage);

    // Cleanup listener on component unmount
    return () => {
      socket.off('livechat:receive_message', handleReceiveMessage);
    };
  }, [socket]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (newMessage.trim() === "" || !user || !socket) return;

    const messageData = {
      sender: { id: user.id, name: user.name },
      text: newMessage.trim(),
      timestamp: new Date().toISOString(),
    };

    // Emit the message to the server
    socket.emit('livechat:send_message', {
      sessionId,
      message: messageData,
    });

    // Since the server broadcasts to everyone (including the sender),
    // we don't need to add the message to state here. The listener will handle it.
    setNewMessage("");
  };

  return (
    <>
      <h3 className="p-3 border-b font-semibold text-gray-800 text-center">Live Chat</h3>
      <div className="flex-grow p-3 overflow-y-auto">
        <div className="space-y-4">
          {messages.map((msg, index) => (
            <div key={index} className={`flex flex-col ${msg.sender.id === user.id ? 'items-end' : 'items-start'}`}>
              <div className={`px-4 py-2 rounded-lg max-w-xs ${msg.sender.id === user.id ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-800'}`}>
                <p className="text-sm font-bold">{msg.sender.id === user.id ? 'You' : msg.sender.name}</p>
                <p className="text-sm">{msg.text}</p>
              </div>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>
      </div>
      <div className="p-2 border-t">
        <form onSubmit={handleSendMessage} className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Send a message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            className="w-full p-2 border rounded-md focus:ring-blue-500 focus:border-blue-500"
          />
          <button type="submit" className="bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 disabled:bg-blue-400" disabled={!newMessage.trim()}>
            <Send size={20} />
          </button>
        </form>
      </div>
    </>
  );
}