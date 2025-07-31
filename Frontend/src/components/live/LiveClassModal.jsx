import React, { useEffect, useRef } from 'react';
import Whiteboard from './Whiteboard.jsx';
import LiveChat from './LiveChat.jsx';
import { useSocket } from '../../hooks/useSocket.js';
import Konva from 'konva';
import { useMutation } from '@tanstack/react-query';
import axiosInstance from '../api/axios.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { X, Save, Eraser, Loader2 } from 'lucide-react';

const saveWhiteboard = async (payload) => (await axiosInstance.post('/api/upload/whiteboard', payload)).data;

export default function LiveClassModal({ sessionId, onClose }) {
  const { user } = useAuth();
  const socket = useSocket(import.meta.env.VITE_BACKEND_URL);
  const stageRef = useRef(null);

  const saveMutation = useMutation({ mutationFn: saveWhiteboard, onSuccess: onClose });

  useEffect(() => {
    if (socket) {
      socket.emit('join_live_session', { sessionId, userId: user?.id });
    }
  }, [socket, sessionId, user]);

  const handleClear = () => {
    if (socket) socket.emit('whiteboard:clear', { sessionId });
  };
  
  const handleSave = () => {
    if (stageRef.current) {
      saveMutation.mutate({ imageDataUrl: stageRef.current.toDataURL(), sessionId });
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-100 rounded-lg shadow-2xl w-full h-full flex flex-col">
        <header className="p-4 border-b flex justify-between items-center bg-white rounded-t-lg">
          <h2 className="text-xl font-bold">Live Class</h2>
          <div className="flex items-center gap-2">
            <button onClick={handleClear} className="bg-yellow-500 text-white font-semibold py-2 px-3 rounded-lg shadow hover:bg-yellow-600 flex items-center gap-2"><Eraser size={18}/> Clear</button>
            <button onClick={handleSave} disabled={saveMutation.isPending} className="bg-blue-600 text-white font-semibold py-2 px-3 rounded-lg shadow hover:bg-blue-700 disabled:bg-blue-400 flex items-center gap-2">{saveMutation.isPending ? <Loader2 className="animate-spin" size={18}/> : <Save size={18}/>}Save & End</button>
            <button onClick={onClose} className="p-2 rounded-full bg-gray-200 hover:bg-gray-300"><X size={20} /></button>
          </div>
        </header>
        <main className="flex-grow flex p-4 gap-4 overflow-hidden">
          <div className="w-3/4 h-full">
            <Whiteboard socket={socket} sessionId={sessionId} stageRef={stageRef} />
          </div>
          <div className="w-1/4 h-full bg-white rounded-lg border flex flex-col">
            <LiveChat socket={socket} sessionId={sessionId} />
          </div>
        </main>
      </div>
    </div>
  );
}
