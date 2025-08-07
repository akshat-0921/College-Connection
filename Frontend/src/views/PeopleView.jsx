import React from 'react';
import { useQuery } from '@tanstack/react-query';
import axiosInstance from '../components/api/axios.jsx';
import { Users, Crown, GraduationCap, User, Mail } from 'lucide-react';
import { useAuth } from '../components/context/AuthContext.jsx';

const fetchClassroomMembers = async (classroomId) => {
  const response = await axiosInstance.get(`/api/classrooms/${classroomId}/members`);
  return response.data;
};

export default function PeopleView({ classroomId }) {
    const { user } = useAuth();
    
    const { data: membersData, isLoading: membersLoading } = useQuery({
        queryKey: ['classroomMembers', classroomId],
        queryFn: () => fetchClassroomMembers(classroomId),
        enabled: !!classroomId
    });

    if (membersLoading) {
        return (
            <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-6">People</h2>
                <div className="flex items-center justify-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                    <span className="ml-2 text-gray-600">Loading members...</span>
                </div>
            </div>
        );
    }

    if (!membersData) {
        return (
            <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-6">People</h2>
                <p className="text-gray-500">Unable to load classroom members.</p>
            </div>
        );
    }

    // Extract data from API response
    const { members = [], professor } = membersData;
    const students = members.filter(member => member.role === 'STUDENT');
    const totalMembers = students.length + 1; // +1 for professor

    const getRoleIcon = (role) => {
        switch (role) {
            case 'PROFESSOR':
                return <Crown className="text-yellow-500" size={20} />;
            case 'STUDENT':
                return <GraduationCap className="text-blue-500" size={20} />;
            default:
                return <User className="text-gray-500" size={20} />;
        }
    };

    const getRoleBadge = (role) => {
        const baseClasses = "px-2 py-1 text-xs font-semibold rounded-full";
        switch (role) {
            case 'PROFESSOR':
                return `${baseClasses} bg-yellow-100 text-yellow-800`;
            case 'STUDENT':
                return `${baseClasses} bg-blue-100 text-blue-800`;
            default:
                return `${baseClasses} bg-gray-100 text-gray-800`;
        }
    };

    const PersonCard = ({ person, role, joinedAt = null, isCurrentUser = false }) => (
        <div className={`bg-white border rounded-lg p-4 hover:shadow-md transition-shadow ${
            isCurrentUser ? 'ring-2 ring-blue-200 bg-blue-50' : ''
        }`}>
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    {/* Profile Image */}
                    <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
                        {person.profileImage ? (
                            <img 
                                src={person.profileImage} 
                                alt={person.name} 
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <User className="text-gray-500" size={24} />
                        )}
                    </div>
                    
                    {/* Name and Info */}
                    <div>
                        <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-gray-900">
                                {person.name}
                                {isCurrentUser && <span className="text-sm text-blue-600 ml-1">(You)</span>}
                            </h3>
                            {getRoleIcon(role)}
                        </div>
                        
                        {person.email && (
                            <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
                                <Mail size={14} />
                                <span>{person.email}</span>
                            </div>
                        )}
                        
                        {person.department && (
                            <p className="text-sm text-gray-600">{person.department}</p>
                        )}
                        
                        {joinedAt && (
                            <p className="text-xs text-gray-500 mt-1">
                                Joined {new Date(joinedAt).toLocaleDateString()}
                            </p>
                        )}
                    </div>
                </div>
                
                {/* Role Badge */}
                <span className={getRoleBadge(role)}>
                    {role.toLowerCase().charAt(0).toUpperCase() + role.toLowerCase().slice(1)}
                </span>
            </div>
        </div>
    );

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                    <Users size={28} />
                    People
                </h2>
                <div className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                    {totalMembers} {totalMembers === 1 ? 'member' : 'members'}
                </div>
            </div>

            <div className="space-y-6">
                {/* Professor Section */}
                <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                        <Crown className="text-yellow-500" size={20} />
                        Teacher
                    </h3>
                    <PersonCard 
                        person={professor} 
                        role="PROFESSOR" 
                        isCurrentUser={user?.id === professor.id}
                    />
                </div>

                {/* Students Section */}
                <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                        <GraduationCap className="text-blue-500" size={20} />
                        Students ({students.length})
                    </h3>
                    
                    {students.length > 0 ? (
                        <div className="grid gap-3">
                            {students.map((member) => (
                                <PersonCard 
                                    key={member.id} 
                                    person={member.user} 
                                    role={member.role}
                                    joinedAt={member.joinedAt}
                                    isCurrentUser={user?.id === member.user.id}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-8 text-gray-500">
                            <GraduationCap className="mx-auto h-12 w-12 text-gray-400 mb-2" />
                            <p>No students have joined this classroom yet.</p>
                            <p className="text-sm mt-1">Share the join code to invite students.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}