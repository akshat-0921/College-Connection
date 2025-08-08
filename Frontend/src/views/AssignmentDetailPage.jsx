import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import axiosInstance from '../components/api/axios.jsx';
import { format } from 'date-fns';
import { Paperclip, Loader2 } from 'lucide-react';
import StudentSubmissionView from '../components/assignments/StudentSubmissionView.jsx';
import ProfessorGradingView from '../components/assignments/ProfessorGradingView.jsx';

const fetchAssignmentDetails = async ({ classroomId, assignmentId, userId, role }) => {
  const assignmentRes = await axiosInstance.get(
    `/api/classrooms/${classroomId}/assignments/${assignmentId}`
  );

  let submissions = [];

  if (role === 'PROFESSOR') {
    const submissionsRes = await axiosInstance.get(
      `/api/classrooms/${classroomId}/assignments/${assignmentId}/submissions`
    );
    submissions = submissionsRes.data;
  } else if (assignmentRes.data.submissions?.length > 0) {
    submissions = assignmentRes.data.submissions;
  }

  return { assignment: assignmentRes.data, submissions };
};

export default function AssignmentDetailPage({ classroomId }) {
  const { assignmentId } = useParams();
  const [user, setUser] = useState(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const res = await axiosInstance.get('/auth/user/current');
        setUser(res.data.user);
      } catch (err) {
        console.error('User not authenticated.', err);
        setUser(null);
      } finally {
        setIsAuthLoading(false);
      }
    };
    fetchCurrentUser();
  }, []);

  const { data, isLoading, refetch } = useQuery({
    queryKey: ['assignmentDetails', classroomId, assignmentId, user?.id],
    queryFn: () =>
      fetchAssignmentDetails({
        classroomId,
        assignmentId,
        userId: user?.id,
        role: user?.role,
      }),
    enabled: !!classroomId && !!assignmentId && !!user,
  });

  useEffect(() => {
    if (!isAuthLoading && assignmentId) {
      refetch();
    }
  }, [assignmentId, refetch, isAuthLoading]);

  if (isLoading || isAuthLoading) {
    return (
      <div className="text-center p-6 text-gray-500">
        <Loader2 className="animate-spin mx-auto" />
        Loading assignment details...
      </div>
    );
  }

  if (!data?.assignment) return <div>Assignment not found.</div>;

  const { assignment, submissions } = data;

  const mySubmission = submissions.find(
    (s) => s.student?.id === user?.id || s.studentId === user?.id
  );

  return (
    <div>
      <div className="border-b pb-4 mb-6">
        <h2 className="text-3xl font-bold text-gray-800">{assignment.title}</h2>
        <div className="flex items-center gap-4 text-sm text-gray-500 mt-2">
          <span>Points: {assignment.points || 'Ungraded'}</span>
          {assignment.dueDate && (
            <span>Due: {format(new Date(assignment.dueDate), 'PPpp')}</span>
          )}
        </div>
        <p className="mt-4 text-gray-700 whitespace-pre-wrap">{assignment.description}</p>
        {assignment.attachments?.files?.map((file) => (
          <a
            key={file.url}
            href={file.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-2 border p-2 rounded-lg hover:bg-gray-100"
          >
            <Paperclip size={16} /> {file.name}
          </a>
        ))}
      </div>

      {user?.role === 'PROFESSOR' ? (
        <ProfessorGradingView
          submissions={submissions}
          classroomId={classroomId}
          assignmentId={assignmentId}
        />
      ) : (
        <StudentSubmissionView
          classroomId={classroomId}
          assignmentId={assignmentId}
          mySubmission={mySubmission}
        />
      )}
    </div>
  );
}
