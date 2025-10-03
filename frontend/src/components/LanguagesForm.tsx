import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';

interface LanguagesFormProps {
  data: string[];
  onChange: (data: string[]) => void;
}

export const LanguagesForm: React.FC<LanguagesFormProps> = ({ data, onChange }) => {
  const [newLanguage, setNewLanguage] = useState('');

  const addLanguage = () => {
    if (newLanguage.trim() && !data.includes(newLanguage.trim())) {
      onChange([...data, newLanguage.trim()]);
      setNewLanguage('');
    }
  };

  const removeLanguage = (langToRemove: string) => {
    onChange(data.filter(lang => lang !== langToRemove));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addLanguage();
    }
  };

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900">Languages</h3>
      
      <div className="space-y-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={newLanguage}
            onChange={(e) => setNewLanguage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Add a language (e.g., English - Native, Spanish - Fluent)"
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
          />
          <button
            onClick={addLanguage}
            disabled={!newLanguage.trim()}
            className="px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center"
          >
            <Plus size={16} />
          </button>
        </div>

        {data.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {data.map((language, index) => (
              <div
                key={index}
                className="flex items-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg"
              >
                <span className="text-sm">{language}</span>
                <button
                  onClick={() => removeLanguage(language)}
                  className="p-1 hover:bg-gray-200 rounded-full transition-colors"
                >
                  <X size={12} />
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="text-sm text-gray-600 bg-blue-50 p-3 rounded-lg">
          <p className="font-medium mb-1">Tips for adding languages:</p>
          <ul className="list-disc list-inside space-y-1 text-xs">
            <li>Include proficiency level (Native, Fluent, Conversational, Basic)</li>
            <li>List languages most relevant to the job first</li>
            <li>Use standard proficiency descriptors</li>
          </ul>
        </div>
      </div>
    </div>
  );
};