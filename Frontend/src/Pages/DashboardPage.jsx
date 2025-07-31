import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import axiosInstance from '../components/api/axios.jsx'; // Correct the path if needed
import { Link } from 'react-router-dom';
import { Plus, Users } from 'lucide-react';
import CreateClassroomModal from '../components/modals/CreateClassroomModal.jsx';
import JoinClassroomModal from '../components/modals/JoinClassroomModal.jsx';

const fetchUserClassrooms = async () => (await axiosInstance.get('/api/classrooms')).data;

export default function DashboardPage() {
  const [isCreateModalOpen, setCreateModalOpen] = useState(false);
  const [isJoinModalOpen, setJoinModalOpen] = useState(false);

  const { data: classrooms, isLoading, refetch } = useQuery({ 
    queryKey: ['classrooms'], 
    queryFn: fetchUserClassrooms 
  });

  // This function will be passed to the modals to refetch data after a successful action
  const handleSuccess = () => {
    setCreateModalOpen(false);
    setJoinModalOpen(false);
    refetch();
  };

  return (
    <>
      {/* --- Modals --- */}
      {isCreateModalOpen && <CreateClassroomModal onClose={() => setCreateModalOpen(false)} onSuccess={handleSuccess} />}
      {isJoinModalOpen && <JoinClassroomModal onClose={() => setJoinModalOpen(false)} onSuccess={handleSuccess} />}

      <div className="container mx-auto p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">My Classrooms</h1>
          <div className="flex gap-2">
            {/* --- Buttons with onClick handlers --- */}
            <button 
              onClick={() => setJoinModalOpen(true)}
              className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg shadow hover:bg-blue-700 flex items-center gap-2">
              <Plus size={20} /> Join
            </button>
            <button 
              onClick={() => setCreateModalOpen(true)}
              className="bg-green-600 text-white font-semibold py-2 px-4 rounded-lg shadow hover:bg-green-700 flex items-center gap-2">
              <Plus size={20} /> Create
            </button>
          </div>
        </div>
        {isLoading && <p>Loading...</p>}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {classrooms?.map((c) => (
            <Link to={`/classrooms/${c.id}/stream`} key={c.id} className="block group">
              <div className="bg-white rounded-lg shadow-md overflow-hidden h-full flex flex-col justify-between border hover:border-blue-500 hover:shadow-xl transition-all">
                <div className="h-28 bg-blue-500 p-4 text-white flex flex-col justify-between">
                    <h2 className="text-xl font-bold truncate group-hover:text-yellow-300">{c.name}</h2>
                    <p className="text-sm opacity-90">{c.professor.name}</p>
                </div>
                <div className="p-4 border-t flex justify-between items-center text-sm text-gray-500">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${c.roleInClass === 'PROFESSOR' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>{c.roleInClass}</span>
                  <div className="flex items-center gap-1"><Users size={16} /><span>{c.memberCount}</span></div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
