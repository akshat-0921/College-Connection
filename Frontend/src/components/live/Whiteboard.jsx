import React, { useState, useRef, useEffect } from 'react';
import { Stage, Layer, Line } from 'react-konva';

export default function Whiteboard({ socket, sessionId, stageRef }) {
  const [lines, setLines] = useState([]);
  const isDrawing = useRef(false);

  useEffect(() => {
    if (!socket) return;
    const handleDraw = (drawData) => setLines(prev => [...prev, drawData]);
    const handleClear = () => setLines([]);
    socket.on('whiteboard:draw', handleDraw);
    socket.on('whiteboard:clear', handleClear);
    return () => { socket.off('whiteboard:draw', handleDraw); socket.off('whiteboard:clear', handleClear); };
  }, [socket]);

  const handleMouseDown = (e) => { isDrawing.current = true; setLines([...lines, { points: [e.target.getStage().getPointerPosition().x, e.target.getStage().getPointerPosition().y] }]); };
  const handleMouseMove = (e) => {
    if (!isDrawing.current) return;
    const stage = e.target.getStage();
    let lastLine = lines[lines.length - 1];
    lastLine.points = lastLine.points.concat([stage.getPointerPosition().x, stage.getPointerPosition().y]);
    socket?.emit('whiteboard:draw', { sessionId, drawData: { ...lastLine } });
    lines.splice(lines.length - 1, 1, lastLine);
    setLines(lines.concat());
  };
  const handleMouseUp = () => { isDrawing.current = false; };

  return (
    <Stage ref={stageRef} width={window.innerWidth * 0.7} height={window.innerHeight * 0.8} onMouseDown={handleMouseDown} onMousemove={handleMouseMove} onMouseup={handleMouseUp} className="cursor-crosshair bg-white border rounded-lg">
      <Layer>{lines.map((line, i) => <Line key={i} points={line.points} stroke="black" strokeWidth={5} tension={0.5} lineCap="round" />)}</Layer>
    </Stage>
  );
}
