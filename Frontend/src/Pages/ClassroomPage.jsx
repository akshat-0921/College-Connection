import React, { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { NavLink, Route, Routes, useParams, Navigate } from 'react-router-dom';
import axiosInstance from '../components/api/axios.jsx';
import { Book, Users, MessageSquare, Video, ClipboardCopy } from 'lucide-react';
import ClassworkView from '../views/ClassworkView.jsx';
import StreamView from '../views/StreamView.jsx';
import PeopleView from '../views/PeopleView.jsx';
import LiveClassModal from '../components/live/LiveClassModal.jsx';
import AssignmentDetailPage from '../views/AssignmentDetailPage.jsx';

const fetchClassroom = async (id) => (await axiosInstance.get(`/api/classrooms/${id}`)).data;
const startLiveSession = async (classroomId) => (await axiosInstance.post(`/api/classrooms/${classroomId}/live`, { title: "Live Class" })).data;

export default function ClassroomPage() {
  const { classroomId } = useParams();
  const [liveSession, setLiveSession] = useState(null);
  
  const { data: classroom, isLoading } = useQuery({ 
    queryKey: ['classroom', classroomId], 
    queryFn: () => fetchClassroom(classroomId), 
    enabled: !!classroomId 
  });
  
  const startSessionMutation = useMutation({ 
    mutationFn: startLiveSession, 
    onSuccess: setLiveSession 
  });

  const navLinkClass = ({ isActive }) => 
    `flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium ${
      isActive ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'
    }`;

  const copyJoinCode = () => {
    navigator.clipboard.writeText(classroom.joinCode);
    alert("Join code copied to clipboard!");
  };

  if (isLoading) return <div>Loading classroom...</div>;
  if (!classroom) return <div>Classroom not found.</div>;

  return (
    <>
      {liveSession && (
        <LiveClassModal 
          sessionId={liveSession.id} 
          onClose={() => setLiveSession(null)} 
        />
      )}
      <div className="max-w-7xl mx-auto p-8">
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h1 className="text-4xl font-bold text-gray-800">{classroom.name}</h1>
          <p className="text-lg text-gray-600 mt-1">{classroom.subject}</p>
          <div className="mt-2 flex items-center gap-2">
            <p className="text-sm text-gray-500">Join Code:</p>
            <span className="font-mono bg-gray-100 p-2 rounded-md text-gray-800">
              {classroom.joinCode}
            </span>
            <button 
              onClick={copyJoinCode} 
              title="Copy code" 
              className="p-2 text-gray-500 hover:bg-gray-200 rounded-full"
            >
              <ClipboardCopy size={16} />
            </button>
          </div>
          <button 
            onClick={() => startSessionMutation.mutate(classroomId)} 
            className="mt-4 bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg shadow hover:bg-indigo-700 flex items-center gap-2"
          >
            <Video size={20}/> Start Live Class
          </button>
        </div>
        
        {/* Fixed navigation with absolute paths */}
        <nav className="bg-white p-2 rounded-lg shadow-md mb-6 flex justify-center gap-4">
          <NavLink 
            to={`/classrooms/${classroomId}/stream`} 
            className={navLinkClass}
            end
          >
            <MessageSquare size={18} /> Stream
          </NavLink>
          <NavLink 
            to={`/classrooms/${classroomId}/classwork`} 
            className={navLinkClass}
          >
            <Book size={18} /> Classwork
          </NavLink>
          <NavLink 
            to={`/classrooms/${classroomId}/people`} 
            className={navLinkClass}
          >
            <Users size={18} /> People
          </NavLink>
        </nav>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <Routes>
            <Route path="stream" element={<StreamView classroomId={classroomId} />} />
            <Route path="classwork" element={<ClassworkView classroomId={classroomId} />} />
            <Route path="assignments/:assignmentId" element={<AssignmentDetailPage classroomId={classroomId} />} />
            <Route path="people" element={<PeopleView classroomId={classroomId} />} />
            <Route path="*" element={<Navigate to={`/classrooms/${classroomId}/stream`} replace />} />
          </Routes>
        </div>
      </div>
    </>
  );
}