import { useEffect, useRef } from 'react';
import { io } from 'socket.io-client';

export const useSocket = (uri) => {
  const socketRef = useRef(null);
  useEffect(() => {
    const socketIo = io(uri, { withCredentials: true });
    socketRef.current = socketIo;
    return () => { socketIo.disconnect(); };
  }, [uri]);
  return socketRef.current;
};