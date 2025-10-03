import React from 'react';
import { CVData, Template } from '../types/cv';

interface CVPreviewProps {
  data: CVData;
  template: Template;
}

export const CVPreview: React.FC<CVPreviewProps> = ({ data, template }) => {
  const { personalInfo, education, experience, skills } = data;

  const renderClassicTemplate = () => (
    <div className="max-w-full mx-auto bg-white font-serif leading-relaxed text-gray-900 px-4">
      {/* Header */}
      <div className="text-center pb-4 border-b border-gray-300">
        <h1 className="text-2xl font-bold mb-2">{personalInfo.name || 'Your Name'}</h1>
        <div className="flex flex-wrap justify-center gap-2 text-sm text-gray-600">
          •{personalInfo.location && <span>{personalInfo.location}</span>}•
          {personalInfo.phone && <span>{personalInfo.phone}</span>}•
          {personalInfo.email && <span>{personalInfo.email}</span>}
        </div>
      </div>

      {/* Summary */}
      {personalInfo.summary && (
        <div className="mt-6">
          <h2 className="text-lg font-bold mb-2 text-gray-800 border-b border-gray-300 pb-1">
            PROFESSIONAL SUMMARY
          </h2>
          <p className="text-sm leading-relaxed ml-4">{personalInfo.summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div className="mt-6">
          <h2 className="text-lg font-bold mb-3 text-gray-800 border-b border-gray-300 pb-1">
            EXPERIENCE
          </h2>
          <div className="space-y-4 ml-4">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-bold text-sm">{exp.title || 'Job Title'}</h3>
                  <span className="text-sm text-gray-600">{exp.duration}</span>
                </div>
                <p className="font-medium text-sm text-gray-700 mb-2">{exp.company || 'Company Name'}</p>
                {exp.description && (
                  <div className="text-sm leading-relaxed mb-2">
                    {exp.description.split('\n').map((line, index) => (
                      <div key={index}>{line}</div>
                    ))}
                  </div>
                )}
                {exp.projects && exp.projects.length > 0 && (
                  <div className="text-sm leading-relaxed">
                    {exp.projects.map((project, index) => (
                      <div key={index} className="mb-1">
                        <span className="font-semibold">• {project.name}:</span> {project.description}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div className="mt-6">
          <h2 className="text-lg font-bold mb-3 text-gray-800 border-b border-gray-300 pb-1">
            EDUCATION
          </h2>
          <div className="space-y-3 ml-4">
            {education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-sm">{edu.degree || 'Degree'}</h3>
                    <p className="text-sm text-gray-700">{edu.school || 'School Name'}</p>
                  </div>
                  <div className="text-right text-sm text-gray-600">
                    <div>{edu.year}</div>
                    {edu.gpa && <div>GPA: {edu.gpa}</div>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div className="mt-6">
          <h2 className="text-lg font-bold mb-3 text-gray-800 border-b border-gray-300 pb-1">
            SKILLS
          </h2>
          <div className="text-sm leading-relaxed ml-4">
            {skills.join(' • ')}
          </div>
        </div>
      )}

      {/* Certifications */}
      {data.certifications && data.certifications.length > 0 && (
        <div className="mt-6">
          <h2 className="text-lg font-bold mb-2 text-gray-800 border-b border-gray-300 pb-1">
            CERTIFICATIONS
          </h2>
          <div className="text-sm leading-relaxed ml-4">
            {data.certifications.join(' • ')}
          </div>
        </div>
      )}

      {/* Languages */}
      {data.languages && data.languages.length > 0 && (
        <div className="mt-6">
          <h2 className="text-lg font-bold mb-2 text-gray-800 border-b border-gray-300 pb-1">
            LANGUAGES
          </h2>
          <div className="text-sm leading-relaxed ml-4">
            {data.languages.join(' • ')}
          </div>
        </div>
      )}
    </div>
  );

  const renderModernTemplate = () => (
    <div className="max-w-full mx-auto bg-white font-sans text-gray-900 px-4">
      {/* Header */}
      <div className="pb-6 border-b-2 border-blue-200">
        <h1 className="text-3xl font-light mb-3 text-gray-800">{personalInfo.name || 'Your Name'}</h1>
        <div className="flex flex-wrap gap-3 text-sm text-gray-600">
          •{personalInfo.location && <span>{personalInfo.location}</span>}•
          {personalInfo.phone && <span>{personalInfo.phone}</span>}•
          {personalInfo.email && <span>{personalInfo.email}</span>}
        </div>
      </div>

      {/* Summary */}
      {personalInfo.summary && (
        <div className="mt-6">
          <h2 className="text-xl font-light mb-3 text-blue-600 uppercase tracking-wider">
            Summary
          </h2>
          <p className="text-sm leading-relaxed text-gray-700 ml-4">{personalInfo.summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div className="mt-8">
          <h2 className="text-xl font-light mb-4 text-blue-600 uppercase tracking-wider">
            Experience
          </h2>
          <div className="space-y-6 ml-4">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-base text-gray-800">{exp.title || 'Job Title'}</h3>
                  <span className="text-sm text-gray-500">{exp.duration}</span>
                </div>
                <p className="font-medium text-sm text-blue-600 mb-3">{exp.company || 'Company Name'}</p>
                {exp.description && (
                  <div className="text-sm leading-relaxed text-gray-700 mb-3">
                    {exp.description.split('\n').map((line, index) => (
                      <div key={index}>{line}</div>
                    ))}
                  </div>
                )}
                {exp.projects && exp.projects.length > 0 && (
                  <div className="text-sm leading-relaxed text-gray-700">
                    {exp.projects.map((project, index) => (
                      <div key={index} className="mb-2">
                        <span className="font-semibold text-blue-700">• {project.name}:</span> {project.description}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div className="mt-8">
          <h2 className="text-xl font-light mb-4 text-blue-600 uppercase tracking-wider">
            Education
          </h2>
          <div className="space-y-4 ml-4">
            {education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-base text-gray-800">{edu.degree || 'Degree'}</h3>
                    <p className="text-sm text-gray-600">{edu.school || 'School Name'}</p>
                  </div>
                  <div className="text-right text-sm text-gray-500">
                    <div>{edu.year}</div>
                    {edu.gpa && <div>GPA: {edu.gpa}</div>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div className="mt-8">
          <h2 className="text-xl font-light mb-4 text-blue-600 uppercase tracking-wider">
            Skills
          </h2>
          <div className="text-sm leading-relaxed text-gray-700 ml-4">
            {skills.join(' • ')}
          </div>
        </div>
      )}

      {/* Certifications */}
      {data.certifications && data.certifications.length > 0 && (
        <div className="mt-8">
          <h2 className="text-xl font-light mb-4 text-blue-600 uppercase tracking-wider">
            Certifications
          </h2>
          <div className="text-sm leading-relaxed text-gray-700 ml-4">
            {data.certifications.join(' • ')}
          </div>
        </div>
      )}

      {/* Languages */}
      {data.languages && data.languages.length > 0 && (
        <div className="mt-8">
          <h2 className="text-xl font-light mb-4 text-blue-600 uppercase tracking-wider">
            Languages
          </h2>
          <div className="text-sm leading-relaxed text-gray-700 ml-4">
            {data.languages.join(' • ')}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div id="cv-preview" className="h-full bg-white border border-gray-200 rounded-lg shadow-sm p-10 overflow-y-auto max-h-screen">
      {template.id === 'modern' ? renderModernTemplate() : renderClassicTemplate()}
    </div>
  );
};