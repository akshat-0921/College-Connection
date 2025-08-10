// src/pages/SignInSecurityPage.jsx
import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import Email from './OptionsPage/Email';
import PhoneNumber from './OptionsPage/PhoneNumber';
import Password from './OptionsPage/Password';

const SignInSecurityPage = () => {
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [showPhoneModal, setShowPhoneModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);

  const handleClick = (item) => {
    if (item === 'Email addresses') setShowEmailModal(true);
    if (item === 'Phone numbers') setShowPhoneModal(true);
    if (item === 'Password') setShowPasswordModal(true);
  };

  return (
    <div className="flex-1 -mt-2 relative">
      {/* Modals */}
      {showEmailModal && <Email onClose={() => setShowEmailModal(false)} />}
      {showPhoneModal && <PhoneNumber onClose={() => setShowPhoneModal(false)} />}
      {showPasswordModal && <Password onClose={() => setShowPasswordModal(false)} />}

      <div className="bg-slate-800/50 rounded-lg border border-slate-700 p-4">
        <h3 className="text-white text-xl font-semibold mb-4">Sign in & Security</h3>
        <div className="space-y-4">
          {[
            'Password',
            'Two-factor authentication',
            'Email addresses',
            'Phone numbers',
          ].map((item, index) => (
            <div
              key={index}
              onClick={() => handleClick(item)}
              className="flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors hover:bg-slate-700/50 text-white"
            >
              <span className="text-lg">{item}</span>
              <ChevronRight size={22} className="text-gray-400" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SignInSecurityPage;
