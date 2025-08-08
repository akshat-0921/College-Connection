import React, { useState, useEffect } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { NavLink, Route, Routes, useParams, Navigate } from 'react-router-dom';
import axiosInstance from '../components/api/axios.jsx';
import { Book, Users, MessageSquare, Video, ClipboardCopy, Loader2 } from 'lucide-react';
import ClassworkView from '../views/ClassworkView.jsx';
import StreamView from '../views/StreamView.jsx';
import PeopleView from '../views/PeopleView.jsx';
import LiveClassModal from '../components/live/LiveClassModal.jsx';
import AssignmentDetailPage from '../views/AssignmentDetailPage.jsx';

// --- API Functions ---
const fetchClassroom = async (id) => {
  const response = await axiosInstance.get(`/api/classrooms/${id}`);
  return response.data;
};

const startLiveSession = async (classroomId) => {
  const response = await axiosInstance.post(`/api/classrooms/${classroomId}/live`, { title: "Live Class" });
  return response.data;
};

export default function ClassroomPage() {
  const { classroomId } = useParams();
  const [liveSession, setLiveSession] = useState(null);
  
  // --- State for manual user fetching ---
  const [user, setUser] = useState(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  // --- Manually fetch the current user ---
  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const res = await axiosInstance.get("/auth/user/current");
        setUser(res.data.user);
      } catch (err) {
        console.error("User not authenticated, redirecting.", err);
        setUser(null); // Ensure user is null on error
      } finally {
        setIsAuthLoading(false);
      }
    };
    fetchCurrentUser();
  }, []); // Empty dependency array means this runs once on mount

  const { data: classroom, isLoading: isClassroomLoading, isError } = useQuery({
    queryKey: ['classroom', classroomId],
    queryFn: () => fetchClassroom(classroomId),
    enabled: !!classroomId && !isAuthLoading, // Only run when auth check is complete
  });

  const startSessionMutation = useMutation({
    mutationFn: startLiveSession,
    onSuccess: (data) => setLiveSession(data),
    onError: (error) => console.error("Failed to start live session:", error),
  });

  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      isActive ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'
    }`;

  const copyJoinCode = () => {
    if (classroom?.joinCode) {
      navigator.clipboard.writeText(classroom.joinCode);
      alert("Join code copied to clipboard!");
    }
  };

  // Loading and Authentication Checks
  if (isAuthLoading || isClassroomLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader2 className="animate-spin text-blue-500" size={48} />
      </div>
    );
  }

  // If auth is done and there's no user, redirect to login
  if (!user) {
    return <Navigate to="/" replace />;
  }

  if (isError || !classroom) {
    return <div className="text-center p-8 text-red-600">Classroom not found.</div>;
  }

  return (
    <>
      {liveSession && (
        <LiveClassModal sessionId={liveSession.id} onClose={() => setLiveSession(null)} />
      )}
      <div className="max-w-7xl mx-auto p-4 sm:p-8">
        {/* Classroom Header */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800">{classroom.name}</h1>
          <p className="text-md sm:text-lg text-gray-600 mt-1">{classroom.subject}</p>
          <div className="mt-4 flex items-center gap-2 flex-wrap">
            <p className="text-sm text-gray-500 font-semibold">Join Code:</p>
            <span className="font-mono bg-gray-100 p-2 rounded-md text-gray-800">{classroom.joinCode}</span>
            <button onClick={copyJoinCode} title="Copy code" className="p-2 text-gray-500 hover:bg-gray-200 rounded-full transition-colors">
              <ClipboardCopy size={16} />
            </button>
          </div>
          <button onClick={() => startSessionMutation.mutate(classroomId)} disabled={startSessionMutation.isLoading} className="mt-4 bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg shadow hover:bg-indigo-700 flex items-center gap-2 transition-colors disabled:bg-indigo-300">
            <Video size={20} />
            {startSessionMutation.isLoading ? 'Starting...' : 'Start Live Class'}
          </button>
        </div>
        {/* Navigation */}
        <nav className="bg-white p-2 rounded-lg shadow-md mb-6 flex justify-center gap-2 sm:gap-4">
          <NavLink to={`/classrooms/${classroomId}/stream`} className={navLinkClass} end><MessageSquare size={18} /> Stream</NavLink>
          <NavLink to={`/classrooms/${classroomId}/classwork`} className={navLinkClass}><Book size={18} /> Classwork</NavLink>
          <NavLink to={`/classrooms/${classroomId}/people`} className={navLinkClass}><Users size={18} /> People</NavLink>
        </nav>
        {/* Content - Pass user as a prop to child components */}
        <div className="bg-white p-4 sm:p-6 rounded-lg shadow-md">
          <Routes>
            <Route path="stream" element={<StreamView classroomId={classroomId} user={user} />} />
            <Route path="classwork" element={<ClassworkView classroomId={classroomId} user={user} />} />
            <Route path="assignments/:assignmentId" element={<AssignmentDetailPage classroomId={classroomId} user={user} />} />
            <Route path="people" element={<PeopleView classroomId={classroomId} user={user} />} />
            <Route path="*" element={<Navigate to={`/classrooms/${classroomId}/stream`} replace />} />
          </Routes>
        </div>
      </div>
    </>
  );
}
