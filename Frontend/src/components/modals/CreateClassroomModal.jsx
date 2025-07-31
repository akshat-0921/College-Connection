import React from 'react';
import { useForm } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import axiosInstance from '../api/axios.jsx';
import { X, Loader2 } from 'lucide-react';

const createClassroom = async (data) => (await axiosInstance.post('/api/classrooms', data)).data;

export default function CreateClassroomModal({ onClose, onSuccess }) {
  const { register, handleSubmit, formState: { errors } } = useForm();
  
  const mutation = useMutation({
    mutationFn: createClassroom,
    onSuccess: () => {
      alert("Classroom created successfully!");
      onSuccess();
    },
    onError: (error) => {
      alert(`Error: ${error.response?.data?.message || "Could not create classroom."}`);
    }
  });

  const onSubmit = (data) => {
    mutation.mutate(data);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"><X size={24} /></button>
        <h2 className="text-2xl font-bold mb-4">Create a New Classroom</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Classroom Name</label>
            <input type="text" {...register('name', { required: "Classroom name is required" })} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
          </div>
          <div>
            <label htmlFor="subject" className="block text-sm font-medium text-gray-700">Subject (Optional)</label>
            <input type="text" {...register('subject')} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" />
          </div>
          <div className="flex justify-end gap-4 pt-4">
            <button type="button" onClick={onClose} className="py-2 px-4 border rounded-md shadow-sm text-sm font-medium hover:bg-gray-50">Cancel</button>
            <button type="submit" disabled={mutation.isPending} className="py-2 px-4 border rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 disabled:bg-green-400 flex items-center gap-2">
              {mutation.isPending && <Loader2 className="animate-spin" size={16}/>}
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
