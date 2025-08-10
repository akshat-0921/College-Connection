import React from 'react';
import { Camera, Mic, Smile, Send } from 'lucide-react';

const MessageInput = ({ input, setInput, onSend, selectedName }) => (
  <div className="p-4 border-t border-slate-700">
    <div className="flex items-center space-x-2">
      <button className="p-2 hover:bg-slate-700 rounded-full">
        <Camera className="w-5 h-5 text-gray-300" />
      </button>
      <div className="flex-1 relative">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && onSend()}
          placeholder={`Message ${selectedName}...`}
          className="w-full py-2 px-4 bg-slate-700 border border-slate-600 rounded-full focus:ring-2 focus:ring-green-500 text-white placeholder-gray-400"
        />
        <button className="absolute right-2 top-1/2 -translate-y-1/2 p-1 hover:bg-slate-600 rounded-full">
          <Smile className="w-4 h-4 text-gray-300" />
        </button>
      </div>
      <button className="p-2 hover:bg-slate-700 rounded-full">
        <Mic className="w-5 h-5 text-gray-300" />
      </button>
      <button
        onClick={onSend}
        className="p-2 bg-green-500 text-white rounded-full hover:bg-green-600"
      >
        <Send className="w-5 h-5" />
      </button>
    </div>
  </div>
);

export default MessageInput;
