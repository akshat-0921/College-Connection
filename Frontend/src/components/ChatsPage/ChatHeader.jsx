import React from 'react';
import { Phone, Video, Info } from 'lucide-react';

const ChatHeader = ({ chat }) => {
  if (!chat) return null;

  return (
    <div className="flex items-center justify-between p-4 border-b border-slate-700">
      <div className="flex items-center">
        <div className="relative">
          <img src={chat.avatar} alt={chat.name} className="w-10 h-10 rounded-full object-cover" />
          {chat.online && (
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 rounded-full border-2 border-slate-800"></div>
          )}
        </div>
        <div className="ml-3">
          <h2 className="font-medium text-white">{chat.name}</h2>
          <p className="text-sm text-gray-400">{chat.online ? 'Active now' : 'Offline'}</p>
        </div>
      </div>
      <div className="flex items-center space-x-2">
        <button className="p-2 hover:bg-slate-700 rounded-full">
          <Phone className="w-5 h-5 text-gray-300" />
        </button>
        <button className="p-2 hover:bg-slate-700 rounded-full">
          <Video className="w-5 h-5 text-gray-300" />
        </button>
        <button className="p-2 hover:bg-slate-700 rounded-full">
          <Info className="w-5 h-5 text-gray-300" />
        </button>
      </div>
    </div>
  );
};

export default ChatHeader;
