import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';

interface CertificationsFormProps {
  data: string[];
  onChange: (data: string[]) => void;
}

export const CertificationsForm: React.FC<CertificationsFormProps> = ({ data, onChange }) => {
  const [newCertification, setNewCertification] = useState('');

  const addCertification = () => {
    if (newCertification.trim() && !data.includes(newCertification.trim())) {
      onChange([...data, newCertification.trim()]);
      setNewCertification('');
    }
  };

  const removeCertification = (certToRemove: string) => {
    onChange(data.filter(cert => cert !== certToRemove));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addCertification();
    }
  };

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900">Certifications</h3>
      
      <div className="space-y-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={newCertification}
            onChange={(e) => setNewCertification(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Add a certification (e.g., AWS Certified Solutions Architect)"
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
          />
          <button
            onClick={addCertification}
            disabled={!newCertification.trim()}
            className="px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center"
          >
            <Plus size={16} />
          </button>
        </div>

        {data.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {data.map((cert, index) => (
              <div
                key={index}
                className="flex items-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg"
              >
                <span className="text-sm">{cert}</span>
                <button
                  onClick={() => removeCertification(cert)}
                  className="p-1 hover:bg-gray-200 rounded-full transition-colors"
                >
                  <X size={12} />
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="text-sm text-gray-600 bg-blue-50 p-3 rounded-lg">
          <p className="font-medium mb-1">Tips for adding certifications:</p>
          <ul className="list-disc list-inside space-y-1 text-xs">
            <li>Include relevant professional certifications</li>
            <li>Add expiration dates if applicable (e.g., "AWS SAA (Expires 2025)")</li>
            <li>List industry-recognized certifications first</li>
          </ul>
        </div>
      </div>
    </div>
  );
};