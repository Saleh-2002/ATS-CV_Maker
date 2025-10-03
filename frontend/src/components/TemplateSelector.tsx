import React from 'react';
import { Template } from '../types/cv';

interface TemplateSelectorProps {
  templates: Template[];
  selectedTemplate: Template;
  onTemplateChange: (template: Template) => void;
}

export const TemplateSelector: React.FC<TemplateSelectorProps> = ({
  templates,
  selectedTemplate,
  onTemplateChange,
}) => {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900">Template</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {templates.map((template) => (
          <button
            key={template.id}
            onClick={() => onTemplateChange(template)}
            className={`p-4 text-left border rounded-lg transition-all ${
              selectedTemplate.id === template.id
                ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-200'
                : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
            }`}
          >
            <h4 className="font-medium text-sm text-gray-900">{template.name}</h4>
            <p className="text-xs text-gray-600 mt-1">{template.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
};