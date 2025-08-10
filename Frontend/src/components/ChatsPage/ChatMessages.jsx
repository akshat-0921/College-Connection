import React from 'react';

const ChatMessages = ({ messages }) => (
  <div className="flex-1 overflow-y-auto p-4 space-y-4">
    {messages.map(message => (
      <div key={message.id} className={`flex ${message.sent ? 'justify-end' : 'justify-start'}`}>
        <div className="max-w-xs lg:max-w-md px-4 py-2 rounded-2xl bg-gray-500 text-white">
          <p className="text-sm">{message.text}</p>
          <p className="text-xs mt-1 text-gray-200">{message.time}</p>
        </div>
      </div>
    ))}
  </div>
);

export default ChatMessages;
