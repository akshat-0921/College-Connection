
import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../api/axios.jsx';
import { UploadCloud, File as FileIcon, X, Loader2 } from 'lucide-react';

const uploadFile = async (file) => {
    const formData = new FormData();
    formData.append('attachment', file);
    const response = await axiosInstance.post('/api/upload/attachment', formData);
    return response.data.file;
};

const submitWork = async ({ classroomId, assignmentId, attachments }) => {
    const response = await axiosInstance.post(
        `/api/classrooms/${classroomId}/assignments/${assignmentId}/submissions`,
        { attachments }
    );
    return response.data;
};

export default function StudentSubmissionView({ classroomId, assignmentId, mySubmission }) {
    const [attachments, setAttachments] = useState(mySubmission?.attachments?.files || []);
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    const uploadMutation = useMutation({
        mutationFn: uploadFile,
        onSuccess: (data) => setAttachments(prev => [...prev, data])
    });

    const submitMutation = useMutation({
        mutationFn: submitWork,
        onSuccess: () => {
            alert("Work submitted successfully!");
            queryClient.invalidateQueries({ queryKey: ['assignmentDetails', classroomId, assignmentId] });
            navigate(`/classrooms/${classroomId}`); // Redirect to classroom page
        }
    });

    const handleFileChange = (e) => {
        if (e.target.files?.[0]) {
            uploadMutation.mutate(e.target.files[0]);
        }
    };

    const handleSubmitWork = () => {
        submitMutation.mutate({ classroomId, assignmentId, attachments: { files: attachments } });
    };

    return (
        <div className="bg-gray-50 p-4 rounded-lg border max-w-sm ml-auto">
            <h3 className="font-bold text-lg mb-2">Your Work</h3>
            <div className="space-y-2 mb-4">
                {attachments.map((file, i) => (
                    <div key={i} className="flex items-center justify-between bg-white p-2 rounded-md border">
                        <a
                            href={file.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-sm text-blue-600"
                        >
                            <FileIcon size={16} />
                            {file.name}
                        </a>
                        <button
                            onClick={() => setAttachments(attachments.filter((_, idx) => idx !== i))}
                            className="text-red-500"
                        >
                            <X size={16} />
                        </button>
                    </div>
                ))}
            </div>

            <label
                htmlFor="student-file-upload"
                className="w-full cursor-pointer border-2 border-dashed p-4 rounded-md flex items-center justify-center gap-2 hover:bg-gray-100"
            >
                <UploadCloud size={20} /> Add or Create
            </label>
            <input
                id="student-file-upload"
                type="file"
                className="sr-only"
                onChange={handleFileChange}
                disabled={uploadMutation.isPending}
            />

            {uploadMutation.isPending && (
                <div className="text-sm text-gray-500 mt-2 flex items-center gap-2">
                    <Loader2 className="animate-spin" /> Uploading...
                </div>
            )}

            <button
                onClick={handleSubmitWork}
                disabled={submitMutation.isPending || attachments.length === 0}
                className="w-full mt-4 bg-blue-600 text-white font-semibold py-2 rounded-lg shadow disabled:bg-gray-400"
            >
                {mySubmission ? 'Resubmit' : 'Mark as done'}
            </button>
        </div>
    );
}
