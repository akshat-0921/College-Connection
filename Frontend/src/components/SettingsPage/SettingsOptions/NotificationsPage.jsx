import React from 'react';
import { ChevronRight } from 'lucide-react';

const NotificationsPage = () => {
  return (
    <div className="flex-1 -mt-2">
      <div className="bg-slate-800/50 rounded-lg border border-slate-700 p-4">
        <h3 className="text-white text-xl font-semibold mb-4">Notifications</h3>
        <div className="space-y-4">
          {[
            'Push notifications'
          ].map((item, index) => (
            <div
              key={index}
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

export default NotificationsPage;
