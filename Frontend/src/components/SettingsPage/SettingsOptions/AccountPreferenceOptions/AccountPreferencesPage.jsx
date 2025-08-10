// src/pages/AccountPreferencesPage.jsx
import React, { useState } from 'react';
import { ChevronRight, Moon, User2 } from 'lucide-react';
import EditInfo from './OptionsPage/EditInfo';
import DemographicInfo from './OptionsPage/DemographicInfo';
import Verifications from './OptionsPage/Verifications';
import DarkMode from './OptionsPage/DarkMode';
import HibernateAccount from './OptionsPage/HibernateAccount';

const AccountPreferencesPage = () => {
  const [showIntroModal, setShowIntroModal] = useState(false);
  const [showDemoModal, setShowDemoModal] = useState(false);
  const [showVerificationsModal, setShowVerificationsModal] = useState(false);
  const [showDarkMode, setShowDarkMode] = useState(false);
  const [showHibernateModal, setShowHibernateModal] = useState(false);

  return (
    <div className="flex-1 -mt-2 relative">
      {/* Modals */}
      {showIntroModal && <EditInfo onClose={() => setShowIntroModal(false)} />}
      {showDemoModal && <DemographicInfo onClose={() => setShowDemoModal(false)} />}
      {showVerificationsModal && <Verifications onClose={() => setShowVerificationsModal(false)} />}
      {showDarkMode && <DarkMode onClose={() => setShowDarkMode(false)} />}
      {showHibernateModal && <HibernateAccount onClose={() => setShowHibernateModal(false)} />}

      {/* Profile Information */}
      <div className="mb-8">
        <div className="bg-slate-800/50 rounded-lg border border-slate-700 p-4">
          <h3 className="text-white text-xl font-semibold mb-4">Profile information</h3>
          <div className="space-y-4">
            <div
              onClick={() => setShowIntroModal(true)}
              className="flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors hover:bg-slate-700/50 text-white"
            >
              <span className="text-lg">Name, location, and Department</span>
              <ChevronRight size={22} className="text-gray-400" />
            </div>
            <div
              onClick={() => setShowDemoModal(true)}
              className="flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors hover:bg-slate-700/50 text-white"
            >
              <span className="text-lg">Personal demographic information</span>
              <ChevronRight size={22} className="text-gray-400" />
            </div>
            <div
              onClick={() => setShowVerificationsModal(true)}
              className="flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors hover:bg-slate-700/50 text-white"
            >
              <span className="text-lg">Verifications</span>
              <ChevronRight size={22} className="text-gray-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Display */}
      <div className="mb-8">
        <div className="bg-slate-800/50 rounded-lg border border-slate-700 p-4">
          <h3 className="text-white text-xl font-semibold mb-4">Display</h3>
          <div
            onClick={() => setShowDarkMode(true)}
            className="flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors hover:bg-slate-700/50 text-white"
          >
            <div className="flex items-center space-x-3">
              <Moon size={22} className="text-green-400" />
              <span className="text-lg">Dark mode</span>
            </div>
            <ChevronRight size={22} className="text-gray-400" />
          </div>
        </div>
      </div>

      {/* Account Management */}
      <div className="mb-8">
        <div className="bg-slate-800/50 rounded-lg border border-slate-700 p-4">
          <h3 className="text-white text-xl font-semibold mb-4">Account management</h3>
          <div className="space-y-4">
            <div
              onClick={() => setShowHibernateModal(true)}
              className="flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors hover:bg-slate-700/50 text-white"
            >
              <span className="text-lg">Hibernate account</span>
              <ChevronRight size={22} className="text-gray-400" />
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors hover:bg-slate-700/50 text-red-400">
              <div className="flex items-center space-x-3">
                <User2 size={22} className="text-red-400" />
                <span className="text-lg">Close account</span>
              </div>
              <ChevronRight size={22} className="text-gray-400" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountPreferencesPage;
