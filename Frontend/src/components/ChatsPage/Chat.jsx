import React, { useState } from 'react';
import ChatList from '../ChatsPage/ChatList';
import ChatHeader from '../ChatsPage/ChatHeader';
import ChatMessages from '../ChatsPage/ChatMessages';
import MessageInput from '../ChatsPage/MessageInput';
import { useNavigate } from 'react-router-dom';

const Chat = () => {
    const [selectedChat, setSelectedChat] = useState(1);
    const [messageInput, setMessageInput] = useState('');
    const [messages, setMessages] = useState({});
    const navigate = useNavigate();
    const chats = [
        {
            id: 1,
            name: "Emma Watson",
            username: "@emmawatson",
            avatar: "https://images.unsplash.com/photo-1494790108755-2616b332c98c?w=60&h=60&fit=crop&crop=face",
            lastMessage: "Hey! How are you doing?",
            time: "2m",
            unread: 2,
            online: true
        },
        {
            id: 2,
            name: "Alex Johnson",
            username: "@alexj",
            avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&crop=face",
            lastMessage: "Thanks for the photos!",
            time: "1h",
            unread: 0,
            online: false
        },
        {
            id: 3,
            name: "Sarah Chen",
            username: "@sarahc",
            avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop&crop=face",
            lastMessage: "See you tomorrow 😊",
            time: "3h",
            unread: 0,
            online: true
        },
        {
            id: 4,
            name: "Mike Rodriguez",
            username: "@mikerod",
            avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop&crop=face",
            lastMessage: "That's awesome!",
            time: "1d",
            unread: 1,
            online: false
        },
        {
            id: 5,
            name: "Lisa Park",
            username: "@lisapark",
            avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=60&h=60&fit=crop&crop=face",
            lastMessage: "Can't wait! 🎉",
            time: "2d",
            unread: 0,
            online: true
        }
    ];


    const getMessages = (chatId) => {
        if (!messages[chatId]) {
            const defaultMessages = {
                1: [
                    { id: 1, text: "Hey! How are you doing?", sent: false, time: "2:30 PM", reactions: [] },
                    { id: 2, text: "I'm doing great! Just finished work", sent: true, time: "2:32 PM", reactions: [] },
                    { id: 3, text: "That's wonderful! Want to grab coffee later?", sent: false, time: "2:35 PM", reactions: ['❤️'] },
                    { id: 4, text: "Absolutely! What time works for you?", sent: true, time: "2:36 PM", reactions: [] },
                    { id: 5, text: "How about 3 PM at the usual place?", sent: false, time: "2:38 PM", reactions: [] },
                    { id: 6, text: "Perfect! See you there", sent: true, time: "2:40 PM", reactions: [] }
                ],
                2: [
                    { id: 1, text: "Thanks for the photos!", sent: false, time: "1:15 PM", reactions: [] },
                    { id: 2, text: "No problem! Glad you liked them", sent: true, time: "1:16 PM", reactions: [] },
                    { id: 3, text: "They look amazing! Where did you take them?", sent: false, time: "1:18 PM", reactions: [] },
                    { id: 4, text: "At the beach downtown. Great lighting there!", sent: true, time: "1:20 PM", reactions: [] }
                ],
                3: [
                    { id: 1, text: "See you tomorrow 😊", sent: false, time: "Yesterday", reactions: [] },
                    { id: 2, text: "Can't wait! What time again?", sent: true, time: "Yesterday", reactions: [] },
                    { id: 3, text: "Let's meet at 10 AM", sent: false, time: "Yesterday", reactions: [] },
                    { id: 4, text: "Sounds good! I'll be there", sent: true, time: "Yesterday", reactions: [] }
                ],
                4: [
                    { id: 1, text: "That's awesome!", sent: false, time: "Yesterday", reactions: [] },
                    { id: 2, text: "Thanks! I'm really excited about it", sent: true, time: "Yesterday", reactions: [] },
                    { id: 3, text: "You should be! It's a great opportunity", sent: false, time: "Yesterday", reactions: [] }
                ],
                5: [
                    { id: 1, text: "Can't wait! 🎉", sent: false, time: "2 days ago", reactions: [] },
                    { id: 2, text: "It's going to be amazing!", sent: true, time: "2 days ago", reactions: [] },
                    { id: 3, text: "I've been planning this for weeks!", sent: false, time: "2 days ago", reactions: [] },
                    { id: 4, text: "Your planning skills are incredible", sent: true, time: "2 days ago", reactions: [] }
                ]
            };
            return defaultMessages[chatId] || [];
        }
        return messages[chatId];
    };

    const sendMessage = () => {
        if (!messageInput.trim() || !selectedChat) return;
        const newMessage = {
            id: Date.now(),
            text: messageInput,
            sent: true,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => ({
            ...prev,
            [selectedChat]: [...getMessages(selectedChat), newMessage]
        }));
        setMessageInput('');
    };

    const selectedChatData = chats.find(chat => chat.id === selectedChat);

    return (
        <div className="min-h-screen bg-slate-900 text-white">
            <div className="w-full flex items-center p-4 border-b border-slate-700">
                <h1 className="text-2xl font-semibold ml-4">Messages</h1>
                <button
                    onClick={() => navigate(-1)}
                    className="text-white text-3xl font-bold absolute right-6 top-3 hover:text-gray-300"
                >
                    &times;
                </button>
            </div>
            <div className="max-w-7xl mx-auto flex h-[calc(100vh-80px)]">
                <ChatList chats={chats} selectedChat={selectedChat} onSelectChat={setSelectedChat} />
                <div className="flex flex-col flex-1 bg-slate-800">
                    <ChatHeader chat={selectedChatData} />
                    <ChatMessages messages={getMessages(selectedChat)} />
                    <MessageInput
                        input={messageInput}
                        setInput={setMessageInput}
                        onSend={sendMessage}
                        selectedName={selectedChatData?.name}
                    />
                </div>
            </div>
        </div>
    );
};

export default Chat;
