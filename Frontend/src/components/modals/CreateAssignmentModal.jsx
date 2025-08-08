import React, { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import axiosInstance from '../api/axios.jsx';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { UploadCloud, X, File as FileIcon, Loader2 } from 'lucide-react';

const schema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
});

export default function CreateAssignmentModal({ classroomId, onClose, onSuccess }) {
  const [attachments, setAttachments] = useState([]);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({ resolver: zodResolver(schema) });

  // Upload file to /api/upload/attachment
  const uploadFile = async (file) => {
    const formData = new FormData();
    formData.append('attachment', file);
    const { data } = await axiosInstance.post('/api/upload/attachment', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data.file;
  };

  const uploadMutation = useMutation({
    mutationFn: uploadFile,
    onSuccess: (data) => {
      setAttachments((prev) => [...prev, data]);
    },
    onError: (error) => {
      console.error("File upload failed:", error);
    }
  });

  // POST to /api/classrooms/:classroomId/assignments
  const createAssignment = async (formData) => {
    const payload = {
      ...formData,
      attachments: { files: attachments },
    };
    return await axiosInstance.post(`/api/classrooms/${classroomId}/assignments`, payload);
  };

  const createMutation = useMutation({
    mutationFn: createAssignment,
    onSuccess: () => {
      onSuccess();
    },
    onError: (error) => {
      console.error("Assignment creation failed:", error);
    }
  });

  const handleFileChange = (e) => {
    if (e.target.files?.[0]) {
      uploadMutation.mutate(e.target.files[0]);
    }
  };

  const onSubmit = (data) => {
    createMutation.mutate(data);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl p-6 relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-gray-800">
          <X size={24} />
        </button>
        <h2 className="text-2xl font-bold mb-4">Create Assignment</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Title</label>
            <input
              type="text"
              {...register('title')}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
            />
            {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <textarea
              {...register('description')}
              rows={4}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
            ></textarea>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Attachments</label>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-dashed rounded-md">
              <div className="space-y-1 text-center">
                <UploadCloud className="mx-auto h-12 w-12 text-gray-400" />
                <label htmlFor="file-upload" className="relative cursor-pointer text-blue-600 hover:text-blue-500">
                  <span className="font-medium">Upload a file</span>
                  <input
                    id="file-upload"
                    type="file"
                    className="sr-only"
                    onChange={handleFileChange}
                    disabled={uploadMutation.isPending}
                  />
                </label>
              </div>
            </div>
          </div>
          {uploadMutation.isPending && (
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Loader2 className="animate-spin" size={16} />
              <span>Uploading...</span>
            </div>
          )}
          {attachments.length > 0 && (
            <div className="space-y-2">
              {attachments.map((file, i) => (
                <div key={i} className="flex items-center justify-between bg-gray-100 p-2 rounded-md">
                  <div className="flex items-center gap-2 text-sm">
                    <FileIcon size={16} />
                    <a
                      href={file.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      {file.name}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setAttachments((prev) => prev.filter((_, idx) => idx !== i))
                    }
                    className="text-red-500"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
          <div className="flex justify-end gap-4">
            <button
              type="button"
              onClick={onClose}
              className="py-2 px-4 border rounded-md shadow-sm text-sm font-medium hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={createMutation.isPending}
              className="py-2 px-4 border rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 flex items-center gap-2"
            >
              {createMutation.isPending && <Loader2 className="animate-spin" size={16} />}
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
