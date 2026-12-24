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
          <div className="p-2">
            <Download size={20} className="text-gray-500" />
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
          <div className="p-2">
            <Upload size={20} className="text-gray-500" />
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
          <div className="p-2">
            <Users size={20} className="text-gray-500" />
          </div>
          <div>
            <div className="text-lg font-semibold text-gray-900">{totalPeers}</div>
            <div className="text-sm text-gray-600">Peers</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md p-4 border border-gray-100">
        <div className="flex items-center gap-3">
          <div className="p-2">
            <HardDrive size={20} className="text-gray-500" />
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
          <div className="p-2">
            <Activity size={20} className="text-gray-500" />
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