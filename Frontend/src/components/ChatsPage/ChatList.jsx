import React from 'react';

const ChatList = ({ chats, selectedChat, onSelectChat }) => (
  <div className="w-80 border-r border-slate-700">
    <div className="p-4 space-y-2 overflow-y-auto h-full">
      {chats.map(chat => {
        const isActive = selectedChat === chat.id;
        return (
          <div
            key={chat.id}
            className={`flex items-center space-x-3 p-4 rounded-lg cursor-pointer transition-colors ${
              isActive
                ? 'bg-slate-800 border border-green-500 text-white'
                : 'hover:bg-slate-700/50 text-gray-300'
            }`}
            onClick={() => onSelectChat(chat.id)}
          >
            <div className="relative">
              <img
                src={chat.avatar}
                alt={chat.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              {chat.online && (
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 rounded-full border-2 border-slate-900"></div>
              )}
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h3 className={`font-medium ${isActive ? 'text-white' : 'text-gray-200'}`}>
                  {chat.name}
                </h3>
                <span className="text-xs text-gray-400">{chat.time}</span>
              </div>
              <p className="text-sm text-gray-400 truncate">{chat.lastMessage}</p>
            </div>
            {chat.unread > 0 && (
              <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-xs text-white font-medium">{chat.unread}</span>
              </div>
            )}
          </div>
        );
      })}
    </div>
  </div>
);

export default ChatList;
