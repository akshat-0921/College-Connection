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

// --- API Functions ---
const fetchClassroom = async (id) => {
  const response = await axiosInstance.get(`/api/classrooms/${id}`);
  return response.data;
};

const startLiveSession = async (classroomId) => {
  const response = await axiosInstance.post(`/api/classrooms/${classroomId}/live`, { title: "Live Class" });
  return response.data;
};

/**
 * Main page for a single classroom.
 * It handles navigation between Stream, Classwork, and People views.
 */
export default function ClassroomPage() {
  const { classroomId } = useParams();
  const [liveSession, setLiveSession] = useState(null);

  // Query to fetch classroom details
  const { data: classroom, isLoading, isError } = useQuery({
    queryKey: ['classroom', classroomId],
    queryFn: () => fetchClassroom(classroomId),
    enabled: !!classroomId, // Ensures the query runs only when classroomId is available
  });

  // Mutation to start a new live session
  const startSessionMutation = useMutation({
    mutationFn: startLiveSession,
    onSuccess: (data) => {
      setLiveSession(data); // Show the live class modal on success
    },
    onError: (error) => {
      console.error("Failed to start live session:", error);
      // You could show an error message to the user here
    }
  });

  // Dynamic class for active navigation links
  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      isActive ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'
    }`;

  // Function to copy the classroom join code to the clipboard
  const copyJoinCode = () => {
    if (classroom?.joinCode) {
      navigator.clipboard.writeText(classroom.joinCode);
      // Consider using a more modern notification system than alert()
      alert("Join code copied to clipboard!");
    }
  };

  if (isLoading) {
    return <div className="text-center p-8">Loading classroom...</div>;
  }

  if (isError || !classroom) {
    return <div className="text-center p-8 text-red-600">Classroom not found or an error occurred.</div>;
  }

  return (
    <>
      {/* Live Session Modal */}
      {liveSession && (
        <LiveClassModal
          sessionId={liveSession.id}
          onClose={() => setLiveSession(null)}
        />
      )}

      <div className="max-w-7xl mx-auto p-4 sm:p-8">
        {/* Classroom Header */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800">{classroom.name}</h1>
          <p className="text-md sm:text-lg text-gray-600 mt-1">{classroom.subject}</p>
          <div className="mt-4 flex items-center gap-2 flex-wrap">
            <p className="text-sm text-gray-500 font-semibold">Join Code:</p>
            <span className="font-mono bg-gray-100 p-2 rounded-md text-gray-800">
              {classroom.joinCode}
            </span>
            <button
              onClick={copyJoinCode}
              title="Copy code"
              className="p-2 text-gray-500 hover:bg-gray-200 rounded-full transition-colors"
            >
              <ClipboardCopy size={16} />
            </button>
          </div>
          <button
            onClick={() => startSessionMutation.mutate(classroomId)}
            disabled={startSessionMutation.isLoading}
            className="mt-4 bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg shadow hover:bg-indigo-700 flex items-center gap-2 transition-colors disabled:bg-indigo-300"
          >
            <Video size={20} />
            {startSessionMutation.isLoading ? 'Starting...' : 'Start Live Class'}
          </button>
        </div>

        {/* Classroom Navigation */}
        <nav className="bg-white p-2 rounded-lg shadow-md mb-6 flex justify-center gap-2 sm:gap-4">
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

        {/* Main Content Area for Nested Routes */}
        <div className="bg-white p-4 sm:p-6 rounded-lg shadow-md">
          <Routes>
            <Route path="stream" element={<StreamView classroomId={classroomId} />} />
            <Route path="classwork" element={<ClassworkView classroomId={classroomId} />} />
            <Route path="assignments/:assignmentId" element={<AssignmentDetailPage classroomId={classroomId} />} />
            <Route path="people" element={<PeopleView classroomId={classroomId} />} />
            {/* Default route redirects to the stream */}
            <Route path="*" element={<Navigate to={`/classrooms/${classroomId}/stream`} replace />} />
          </Routes>
        </div>
      </div>
    </>
  );
}
