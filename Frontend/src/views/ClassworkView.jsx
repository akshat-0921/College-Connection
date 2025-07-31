import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import axiosInstance from '../components/api/axios.jsx';
import { FileText, Clock } from 'lucide-react';
import { format } from 'date-fns';
import CreateAssignmentModal from '../components/modals/CreateAssignmentModal.jsx';
import { useAuth } from '../components/context/AuthContext.jsx';
import { Link } from 'react-router-dom';

const fetchAssignments = async (id) => (await axiosInstance.get(`/api/classrooms/${id}/assignments`)).data;

export default function ClassworkView({ classroomId }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { user } = useAuth();
  
  // Debug: Log user data to console
  console.log('Current user in ClassworkView:', user);
  console.log('User role:', user?.role);
  console.log('User ID:', user?.id);
  
  const { data: assignments, isLoading, refetch } = useQuery({ 
    queryKey: ['assignments', classroomId], 
    queryFn: () => fetchAssignments(classroomId),
    enabled: !!classroomId
  });
  
  const onAssignmentCreated = () => { 
    setIsModalOpen(false); 
    refetch(); 
  };

  if (isLoading) {
    return (
      <div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Classwork</h2>
        </div>
        <p>Loading assignments...</p>
      </div>
    );
  }

  return (
    <div>
      {/* Debug info - remove this in production */}
      <div className="bg-yellow-100 border border-yellow-400 rounded p-3 mb-4 text-sm">
        <strong>Debug Info:</strong><br/>
        User Role: {user?.role || 'undefined'}<br/>
        User ID: {user?.id || 'undefined'}<br/>
        Can Create Assignment: {user?.role === 'PROFESSOR' ? 'YES' : 'NO'}
      </div>

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Classwork</h2>
        
        {/* Show button for both PROFESSOR and classroom creator */}
        {(user?.role === 'PROFESSOR' || user?.role === 'TEACHER') && (
          <button 
            onClick={() => setIsModalOpen(true)} 
            className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg shadow hover:bg-blue-700 transition-colors"
          >
            Create Assignment
          </button>
        )}
        
        {/* Fallback: Show button if user created this classroom (you might need classroom owner info) */}
        {user?.role === 'STUDENT' && (
          <div className="text-sm text-gray-500">
            Note: Students cannot create assignments. Contact your teacher.
          </div>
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
          assignments.map((assignment) => (
            <Link 
              to={`assignments/${assignment.id}`} 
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
                    {assignment.description && (
                      <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                        {assignment.description}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-6 text-sm">
                  {assignment.dueDate && (
                    <div className="flex items-center gap-2 text-gray-600">
                      <Clock size={16} />
                      <span>Due {format(new Date(assignment.dueDate), 'MMM d, yyyy')}</span>
                    </div>
                  )}
                  <div className={`px-3 py-1 rounded-full font-medium text-xs ${
                    assignment.submissions?.[0]?.status === 'SUBMITTED' 
                      ? 'bg-green-100 text-green-800' 
                      : assignment.submissions?.[0]?.status === 'GRADED' 
                      ? 'bg-indigo-100 text-indigo-800' 
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {assignment.submissions?.[0]?.status?.replace('_', ' ') || 'Assigned'}
                  </div>
                </div>
              </div>
            </Link>
          ))
        ) : (
          <div className="text-center py-8">
            <FileText className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No assignments yet</h3>
            <p className="text-gray-500">
              {(user?.role === 'PROFESSOR' || user?.role === 'TEACHER')
                ? 'Create your first assignment to get started.' 
                : 'Your teacher hasn\'t posted any assignments yet.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}