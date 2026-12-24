import React from 'react';
import { Download, Upload, Users, HardDrive, Activity } from 'lucide-react';
import { formatSpeed, formatBytes } from '../utils/formatters';

interface StatsOverviewProps {
  stats: {
    totalDownloadSpeed: number;
    totalUploadSpeed: number;
    totalPeers: number;
    totalSize: number;
    activeTorrents: number;
  };
}

export const StatsOverview: React.FC<StatsOverviewProps> = ({ stats }) => {
  const {
    totalDownloadSpeed,
    totalUploadSpeed,
    totalPeers,
    totalSize,
    activeTorrents,
  } = stats;

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
      <div className="bg-white rounded-xl shadow-md p-4 border border-gray-100">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary-50 rounded-lg">
            <Download size={20} className="text-primary-700" />
          </div>
          <div>
            <div className="text-lg font-semibold text-gray-900">
              {formatSpeed(totalDownloadSpeed)}
            </div>
            <div className="text-sm text-gray-600">Download</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md p-4 border border-gray-100">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-green-50 rounded-lg">
            <Upload size={20} className="text-green-700" />
          </div>
          <div>
            <div className="text-lg font-semibold text-gray-900">
              {formatSpeed(totalUploadSpeed)}
            </div>
            <div className="text-sm text-gray-600">Upload</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md p-4 border border-gray-100">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-teal-50 rounded-lg">
            <Users size={20} className="text-teal-700" />
          </div>
          <div>
            <div className="text-lg font-semibold text-gray-900">{totalPeers}</div>
            <div className="text-sm text-gray-600">Peers</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md p-4 border border-gray-100">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-orange-50 rounded-lg">
            <HardDrive size={20} className="text-orange-700" />
          </div>
          <div>
            <div className="text-lg font-semibold text-gray-900">
              {formatBytes(totalSize)}
            </div>
            <div className="text-sm text-gray-600">Total Size</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md p-4 border border-gray-100">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-pink-50 rounded-lg">
            <Activity size={20} className="text-pink-700" />
          </div>
          <div>
            <div className="text-lg font-semibold text-gray-900">{activeTorrents}</div>
            <div className="text-sm text-gray-600">Active</div>
          </div>
        </div>
      </div>
    </div>
  );
};