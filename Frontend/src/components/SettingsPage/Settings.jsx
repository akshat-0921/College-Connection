import React, { useState } from 'react';
import { ChevronRight, User, Lock, Eye, Bell } from 'lucide-react';
import AccountPreferencesPage from "../SettingsPage/SettingsOptions/AccountPreferenceOptions/AccountPreferencesPage";
import SignInSecurityPage from "../SettingsPage/SettingsOptions/SignInSecurityOptions/SignInSecurityPage";
import VisibilityPage from "../SettingsPage/SettingsOptions/VisibilityPage";
import NotificationsPage from "../SettingsPage/SettingsOptions/NotificationsPage";

const Settings = () => {
  const [activeLabel, setActiveLabel] = useState('account-preferences');

  const labels = [
    { id: 'account-preferences', icon: User, text: 'Account preferences' },
    { id: 'sign-in-security', icon: Lock, text: 'Sign in & security' },
    { id: 'visibility', icon: Eye, text: 'Visibility' },
    { id: 'notifications', icon: Bell, text: 'Notifications' }
  ];

  const renderActivePage = () => {
    switch (activeLabel) {
      case 'account-preferences':
        return <AccountPreferencesPage />;
      case 'sign-in-security':
        return <SignInSecurityPage />;
      case 'visibility':
        return <VisibilityPage />;
      case 'notifications':
        return <NotificationsPage />;
      default:
        return <AccountPreferencesPage />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Top Header Full Width */}
      <div className="w-full flex items-center p-4 border-b border-slate-700">

        <div className="w-12 h-12 bg-gray-600 rounded-full mr-4 flex items-center justify-center">
          <User size={24} className="text-gray-300" />
        </div>
        <h1 className="text-2xl font-semibold">Settings</h1>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto flex">
        {/* Left Sidebar */}
       <div className="w-80 p-4 space-y-2">
          {labels.map((label) => {
            const IconComponent = label.icon;
            const isActive = activeLabel === label.id;

            return (
              <div
                key={label.id}
                className={`flex items-center space-x-3 p-4 rounded-lg cursor-pointer transition-colors ${
                  isActive
                    ? 'bg-slate-800 border border-green-500 text-white'
                    : 'hover:bg-slate-700/50 text-gray-300'
                }`}
                onClick={() => setActiveLabel(label.id)}
              >
                <IconComponent
                  size={20}
                  className={isActive ? 'text-green-400' : 'text-gray-400'}
                />
                <span className="text-base">{label.text}</span>
              </div>
            );
          })}
        </div>

        {/* Right Content Area */}
        <div className="flex-grow p-6">{renderActivePage()}</div>
      </div>
    </div>
  );
};

export default Settings;
