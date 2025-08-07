import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { FileText, Clock, Plus, Loader2 } from 'lucide-react';

import axiosInstance from '../components/api/axios.jsx';
import { useAuth } from '../components/context/AuthContext.jsx';
import CreateAssignmentModal from '../components/modals/CreateAssignmentModal.jsx';

// --- API Functions ---
const fetchAssignments = async (id) => {
  const response = await axiosInstance.get(`/api/classrooms/${id}/assignments`);
  return response.data;
};

const fetchClassroom = async (id) => {
  const response = await axiosInstance.get(`/api/classrooms/${id}`);
  return response.data;
};

/**
 * A more robust debugger component that handles loading states.
 */
const PermissionsDebugger = ({ user, classroom, isLoading }) => {
  if (isLoading) {
    return (
      <div className="bg-gray-100 border-l-4 border-gray-500 text-gray-800 p-4 mb-6 rounded-md flex items-center gap-2">
        <Loader2 className="animate-spin" size={20} />
        <span>Loading permission data...</span>
      </div>
    );
  }

  const canCreate = () => {
    if (!user || !classroom) return false;
    if (user.role === 'PROFESSOR') return true;
    if (classroom.professor?.id === user.id) return true;
    return false;
  };

  return (
    <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-800 p-4 mb-6 rounded-md" role="alert">
      <p className="font-bold">Permissions Debugger (For Dev Only)</p>
      <div className="text-sm mt-2 space-y-1">
        <p><strong>User Loaded:</strong> {user ? '✅ Yes' : '❌ No'}</p>
        {user && <p><strong>User ID:</strong> {user.id}</p>}
        {user && <p><strong>User Role:</strong> '{user.role}'</p>}
        <hr className="my-2 border-yellow-400" />
        <p><strong>Classroom Loaded:</strong> {classroom ? '✅ Yes' : '❌ No'}</p>
        {classroom && <p><strong>Classroom Professor ID:</strong> {classroom.professor?.id || 'Not found'}</p>}
        <hr className="my-2 border-yellow-400" />
        <p className="font-semibold">Checks:</p>
        <p>1. Is user role 'PROFESSOR'? 👉 <strong>{user?.role === 'PROFESSOR' ? '✅ true' : '❌ false'}</strong></p>
        <p>2. Does user ID match professor ID? 👉 <strong>{!!(user && classroom?.professor?.id === user.id) ? '✅ true' : '❌ false'}</strong></p>
        <hr className="my-2 border-yellow-400" />
        <p className="font-bold text-base">Result: "Create" button visible? <span className="text-lg">{canCreate() ? '✅ Yes' : '❌ No'}</span></p>
      </div>
    </div>
  );
};


/**
 * Displays the list of assignments for a classroom.
 * Allows professors to create new assignments.
 */
export default function ClassworkView({ classroomId }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { user } = useAuth(); // Get current user from auth context

  const { data: assignments, isLoading: assignmentsLoading, refetch } = useQuery({
    queryKey: ['assignments', classroomId],
    queryFn: () => fetchAssignments(classroomId),
    enabled: !!classroomId,
  });

  const { data: classroom, isLoading: classroomLoading } = useQuery({
    queryKey: ['classroom', classroomId],
    queryFn: () => fetchClassroom(classroomId),
    enabled: !!classroomId,
  });

  const canCreateAssignments = () => {
    if (!user || !classroom) return false;
    if (user.role === 'PROFESSOR') return true;
    if (classroom.professor?.id === user.id) return true;
    return false;
  };

  const onAssignmentCreated = () => {
    setIsModalOpen(false);
    refetch();
  };

  const isLoading = assignmentsLoading || classroomLoading;

  return (
    <>
      <PermissionsDebugger user={user} classroom={classroom} isLoading={isLoading} />

      {isLoading ? (
        <div className="text-center p-8">
          <Loader2 className="animate-spin mx-auto text-gray-400" size={32} />
          <p className="mt-2 text-gray-500">Loading classwork...</p>
        </div>
      ) : (
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Classwork</h2>
            {canCreateAssignments() && (
              <button
                onClick={() => setIsModalOpen(true)}
                className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg shadow hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                <Plus size={20} />
                Create Assignment
              </button>
            )}
          </div>

          {isModalOpen && (
            <CreateAssignmentModal
              classroomId={classroomId}
              onClose={() => setIsModalOpen(false)}
              onSuccess={onAssignmentCreated}
            />
          )}

          <div className="space-y-4">
            {assignments && assignments.length > 0 ? (
              assignments.map((assignment) => {
                const userSubmission = assignment.submissions?.find(s => s.studentId === user?.id);
                return (
                  <Link
                    to={`/classrooms/${classroomId}/assignments/${assignment.id}`}
                    key={assignment.id}
                    className="block"
                  >
                    <div className="bg-gray-50 border p-4 rounded-lg flex justify-between items-center hover:bg-gray-100 hover:border-blue-500 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="bg-blue-100 p-3 rounded-full">
                          <FileText className="text-blue-600" size={24} />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">{assignment.title}</h3>
                          <p className="text-sm text-gray-500">
                            Posted {format(new Date(assignment.createdAt), 'MMM d')}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-6 text-sm">
                        {assignment.dueDate && (
                          <div className="flex items-center gap-2 text-gray-600">
                            <Clock size={16} />
                            <span>Due {format(new Date(assignment.dueDate), 'MMM d, yyyy')}</span>
                          </div>
                        )}
                        {assignment.points && (
                          <div className="text-gray-600 font-semibold">
                            {assignment.points} pts
                          </div>
                        )}
                        <div className={`px-3 py-1 rounded-full font-medium text-xs ${
                          userSubmission?.status === 'SUBMITTED'
                            ? 'bg-yellow-100 text-yellow-800'
                            : userSubmission?.status === 'GRADED'
                            ? 'bg-green-100 text-green-800'
                            : userSubmission?.status === 'RETURNED'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          {userSubmission?.status === 'SUBMITTED' && 'Turned In'}
                          {userSubmission?.status === 'GRADED' && `Graded (${userSubmission.grade || 'N/A'})`}
                          {userSubmission?.status === 'RETURNED' && 'Returned'}
                          {!userSubmission && 'Assigned'}
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })
            ) : (
              <div className="text-center py-10 bg-gray-50 rounded-lg">
                <FileText className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No assignments yet</h3>
                <p className="text-sm text-gray-500">
                  {canCreateAssignments()
                    ? 'Click "Create Assignment" to get started.'
                    : 'Your teacher hasn\'t posted any assignments.'}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
