import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import axiosInstance from '../api/axios.jsx';
import { Link } from 'react-router-dom';
import { Plus, Users } from 'lucide-react';
import CreateClassroomModal from '../modals/CreateClassroomModal.jsx';
import JoinClassroomModal from '../modals/JoinClassroomModal.jsx';

const fetchUserClassrooms = async () => (await axiosInstance.get('/api/classrooms')).data;

export default function Dashboard() {
  const [isCreateModalOpen, setCreateModalOpen] = useState(false);
  const [isJoinModalOpen, setJoinModalOpen] = useState(false);

  const { data: classrooms, isLoading, refetch } = useQuery({
    queryKey: ['classrooms'],
    queryFn: fetchUserClassrooms,
  });

  const handleSuccess = () => {
    setCreateModalOpen(false);
    setJoinModalOpen(false);
    refetch();
  };

  // For demo, let's split classrooms by roleInClass as "Classes" = PROFESSOR role, "Groups" = others.
  // Adjust this logic as per your real data if needed.
  const classes = classrooms?.filter(c => c.roleInClass === 'PROFESSOR') ?? [];
  const groups = classrooms?.filter(c => c.roleInClass !== 'PROFESSOR') ?? [];

  return (
    <>
      {isCreateModalOpen && <CreateClassroomModal onClose={() => setCreateModalOpen(false)} onSuccess={handleSuccess} />}
      {isJoinModalOpen && <JoinClassroomModal onClose={() => setJoinModalOpen(false)} onSuccess={handleSuccess} />}

      <div className="min-h-screen bg-[#1e293b] text-gray-300">
        {/* Header */}
        <header className="bg-[#273449] shadow-sm sticky top-0 z-10">
          <div className="container mx-auto px-6 py-4 flex items-center justify-between">
            <h1 className="text-2xl font-semibold select-none">Classroom</h1>
            <div className="flex gap-3">
              <button
                onClick={() => setJoinModalOpen(true)}
                className="flex items-center gap-1 bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded shadow transition"
              >
                <Plus size={18} />
                Join class
              </button>
              <button
                onClick={() => setCreateModalOpen(true)}
                className="flex items-center gap-1 bg-green-700 hover:bg-green-800 text-white px-4 py-2 rounded shadow transition"
              >
                <Plus size={18} />
                Create class
              </button>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-6 py-8 space-y-12">
          {/* Classes Section */}
          <section>
            <h2 className="text-xl font-semibold mb-4 border-b border-gray-600 pb-2">Classes</h2>
            {isLoading ? (
              <p>Loading classes...</p>
            ) : classes.length === 0 ? (
              <p className="text-gray-400">No classes found.</p>
            ) : (
              <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {classes.map((c) => (
                  <Link
                    to={`/classrooms/${c.id}/stream`}
                    key={c.id}
                    className="group block rounded-lg shadow-md overflow-hidden bg-[#273449] border border-transparent hover:border-blue-500 hover:shadow-lg transition"
                  >
                    <div
                      className="h-28 bg-gradient-to-r from-blue-700 to-blue-500 p-4 flex flex-col justify-between text-white"
                      style={{ fontFeatureSettings: '"liga" 0' }}
                    >
                      <h3 className="font-bold text-lg truncate group-hover:text-yellow-300" title={c.name}>
                        {c.name}
                      </h3>
                      <p className="opacity-80 text-sm truncate" title={c.professor.name}>
                        Prof. {c.professor.name}
                      </p>
                    </div>

                    <div className="flex justify-between items-center p-4 text-sm text-gray-300 border-t border-gray-600">
                      <span
                        className={`px-2 py-1 rounded-full font-semibold ${
                          c.roleInClass === 'PROFESSOR'
                            ? 'bg-green-700 text-green-300'
                            : 'bg-blue-700 text-blue-300'
                        }`}
                      >
                        {c.roleInClass}
                      </span>
                      <div className="flex items-center gap-1">
                        <Users size={16} />
                        <span>{c.memberCount}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </section>

          {/* Groups Section */}
          <section>
            <h2 className="text-xl font-semibold mb-4 border-b border-gray-600 pb-2">Groups</h2>
            {isLoading ? (
              <p>Loading groups...</p>
            ) : groups.length === 0 ? (
              <p className="text-gray-400">No groups found.</p>
            ) : (
              <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {groups.map((c) => (
                  <Link
                    to={`/classrooms/${c.id}/stream`}
                    key={c.id}
                    className="group block rounded-lg shadow-md overflow-hidden bg-[#273449] border border-transparent hover:border-blue-500 hover:shadow-lg transition"
                  >
                    <div
                      className="h-28 bg-gradient-to-r from-gray-700 to-gray-500 p-4 flex flex-col justify-between text-white"
                      style={{ fontFeatureSettings: '"liga" 0' }}
                    >
                      <h3 className="font-bold text-lg truncate group-hover:text-yellow-300" title={c.name}>
                        {c.name}
                      </h3>
                      <p className="opacity-80 text-sm truncate" title={c.professor.name}>
                        Prof. {c.professor.name}
                      </p>
                    </div>

                    <div className="flex justify-between items-center p-4 text-sm text-gray-300 border-t border-gray-600">
                      <span className="px-2 py-1 rounded-full font-semibold bg-gray-700 text-gray-300">
                        {c.roleInClass}
                      </span>
                      <div className="flex items-center gap-1">
                        <Users size={16} />
                        <span>{c.memberCount}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </section>
        </main>
      </div>
    </>
  );
}
