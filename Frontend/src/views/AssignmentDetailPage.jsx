import React from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import axiosInstance from '../components/api/axios.jsx';
import { useAuth } from '../components/context/AuthContext.jsx';
import { format } from 'date-fns';
import { Paperclip } from 'lucide-react';
import StudentSubmissionView from '../components/assignments/StudentSubmissionView.jsx';
import ProfessorGradingView from '../components/assignments/ProfessorGradingView.jsx';

const fetchAssignmentDetails = async ({ classroomId, assignmentId }) => {
    const assignmentRes = await axiosInstance.get(`/api/classrooms/${classroomId}/assignments`);
    const submissionsRes = await axiosInstance.get(`/api/classrooms/${classroomId}/assignments/${assignmentId}/submissions`);
    const assignment = assignmentRes.data.find(a => a.id === assignmentId);
    return { assignment, submissions: submissionsRes.data };
};

export default function AssignmentDetailPage({ classroomId }) {
    const { assignmentId } = useParams();
    const { user } = useAuth();

    const { data, isLoading } = useQuery({
        queryKey: ['assignmentDetails', classroomId, assignmentId],
        queryFn: () => fetchAssignmentDetails({ classroomId, assignmentId }),
        enabled: !!classroomId && !!assignmentId
    });

    if (isLoading) return <div>Loading assignment details...</div>;
    if (!data?.assignment) return <div>Assignment not found.</div>;

    const { assignment, submissions } = data;
    const mySubmission = submissions.find(s => s.student.id === user.id);

    return (
        <div>
            <div className="border-b pb-4 mb-6">
                <h2 className="text-3xl font-bold text-gray-800">{assignment.title}</h2>
                <div className="flex items-center gap-4 text-sm text-gray-500 mt-2">
                    <span>Points: {assignment.points || 'Ungraded'}</span>
                    {assignment.dueDate && <span>Due: {format(new Date(assignment.dueDate), 'PPpp')}</span>}
                </div>
                <p className="mt-4 text-gray-700 whitespace-pre-wrap">{assignment.description}</p>
                {assignment.attachments?.files?.map(file => (
                    <a key={file.url} href={file.url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-2 border p-2 rounded-lg hover:bg-gray-100">
                        <Paperclip size={16} /> {file.name}
                    </a>
                ))}
            </div>

            {user.role === 'PROFESSOR' ? (
                <ProfessorGradingView submissions={submissions} classroomId={classroomId} assignmentId={assignmentId} />
            ) : (
                <StudentSubmissionView classroomId={classroomId} assignmentId={assignmentId} mySubmission={mySubmission} />
            )}
        </div>
    );
}
