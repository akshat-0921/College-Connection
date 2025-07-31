import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import axiosInstance from '../api/axios.jsx';

const gradeSubmission = async ({ classroomId, assignmentId, submissionId, grade, feedback }) => (await axiosInstance.put(`/api/classrooms/${classroomId}/assignments/${assignmentId}/submissions/${submissionId}/grade`, { grade, feedback })).data;

export default function ProfessorGradingView({ submissions, classroomId, assignmentId }) {
    const [selectedSubmission, setSelectedSubmission] = useState(null);
    const [grade, setGrade] = useState('');
    const [feedback, setFeedback] = useState('');
    const queryClient = useQueryClient();

    const gradeMutation = useMutation({
        mutationFn: gradeSubmission,
        onSuccess: () => {
            alert("Grade posted!");
            setSelectedSubmission(null);
            queryClient.invalidateQueries({ queryKey: ['assignmentDetails', classroomId, assignmentId] });
        }
    });

    const handleSelectSubmission = (submission) => {
        setSelectedSubmission(submission);
        setGrade(submission.grade || '');
        setFeedback(submission.feedback || '');
    };

    const handlePostGrade = () => {
        gradeMutation.mutate({ classroomId, assignmentId, submissionId: selectedSubmission.id, grade, feedback });
    };

    return (
        <div className="grid grid-cols-3 gap-6">
            <div className="col-span-1 border-r pr-6">
                <h3 className="font-bold text-lg mb-2">Student Submissions ({submissions.length})</h3>
                <div className="space-y-2">
                    {submissions.map(sub => (
                        <div key={sub.id} onClick={() => handleSelectSubmission(sub)} className={`p-3 rounded-lg cursor-pointer ${selectedSubmission?.id === sub.id ? 'bg-blue-100 border-blue-500 border' : 'bg-gray-50 hover:bg-gray-100'}`}>
                            <p className="font-semibold">{sub.student.name}</p>
                            <p className={`text-sm ${sub.status === 'GRADED' ? 'text-green-600' : 'text-gray-500'}`}>{sub.status}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div className="col-span-2">
                {selectedSubmission ? (
                    <div>
                        <h3 className="font-bold text-lg mb-2">Grade: {selectedSubmission.student.name}</h3>
                        <div className="mb-4">
                            <p className="font-semibold mb-1">Submitted Files:</p>
                            {selectedSubmission.attachments.files.map(file => (
                                <a key={file.url} href={file.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">{file.name}</a>
                            ))}
                        </div>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium">Grade</label>
                                <input type="number" value={grade} onChange={e => setGrade(e.target.value)} className="mt-1 w-full border-gray-300 rounded-md" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium">Feedback (Private Comment)</label>
                                <textarea value={feedback} onChange={e => setFeedback(e.target.value)} rows="4" className="mt-1 w-full border-gray-300 rounded-md"></textarea>
                            </div>
                            <button onClick={handlePostGrade} disabled={gradeMutation.isPending} className="bg-green-600 text-white font-semibold py-2 px-4 rounded-lg">Post Grade</button>
                        </div>
                    </div>
                ) : (
                    <div className="text-center text-gray-500 pt-16">Select a student submission to view and grade.</div>
                )}
            </div>
        </div>
    );
}
