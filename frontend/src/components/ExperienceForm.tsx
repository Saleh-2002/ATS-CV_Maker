import React from 'react';
import { Plus, X } from 'lucide-react';
import { Experience, Project } from '../types/cv';

interface ExperienceFormProps {
  data: Experience[];
  onChange: (data: Experience[]) => void;
}

export const ExperienceForm: React.FC<ExperienceFormProps> = ({ data, onChange }) => {
  const addExperience = () => {
    const newExperience: Experience = {
      id: Date.now().toString(),
      title: '',
      company: '',
      duration: '',
      description: '',
      projects: []
    };
    onChange([...data, newExperience]);
  };

  const removeExperience = (id: string) => {
    onChange(data.filter(exp => exp.id !== id));
  };

  const updateExperience = (id: string, field: keyof Experience, value: string) => {
    onChange(data.map(exp => 
      exp.id === id ? { ...exp, [field]: value } : exp
    ));
  };

  const addProject = (experienceId: string) => {
    const newProject: Project = {
      id: Date.now().toString(),
      name: '',
      description: ''
    };
    onChange(data.map(exp => 
      exp.id === experienceId 
        ? { ...exp, projects: [...exp.projects, newProject] }
        : exp
    ));
  };

  const removeProject = (experienceId: string, projectId: string) => {
    onChange(data.map(exp => 
      exp.id === experienceId 
        ? { ...exp, projects: exp.projects.filter(proj => proj.id !== projectId) }
        : exp
    ));
  };

  const updateProject = (experienceId: string, projectId: string, field: keyof Project, value: string) => {
    onChange(data.map(exp => 
      exp.id === experienceId 
        ? { 
            ...exp, 
            projects: exp.projects.map(proj => 
              proj.id === projectId ? { ...proj, [field]: value } : proj
            )
          }
        : exp
    ));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-900">Experience</h3>
        <button
          onClick={addExperience}
          className="flex items-center gap-2 px-3 py-2 text-sm bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
        >
          <Plus size={16} />
          Add Experience
        </button>
      </div>

      <div className="space-y-4">
        {data.map((experience) => (
          <div key={experience.id} className="p-4 border border-gray-200 rounded-lg relative">
            <button
              onClick={() => removeExperience(experience.id)}
              className="absolute top-2 right-2 p-1 text-gray-400 hover:text-red-500 transition-colors"
            >
              <X size={16} />
            </button>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Job Title *
                  </label>
                  <input
                    type="text"
                    value={experience.title}
                    onChange={(e) => updateExperience(experience.id, 'title', e.target.value)}
                    placeholder="Software Engineer"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Company *
                  </label>
                  <input
                    type="text"
                    value={experience.company}
                    onChange={(e) => updateExperience(experience.id, 'company', e.target.value)}
                    placeholder="Company Name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Duration *
                </label>
                <input
                  type="text"
                  value={experience.duration}
                  onChange={(e) => updateExperience(experience.id, 'duration', e.target.value)}
                  placeholder="Jan 2023 - Present"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                />
              </div>

              {/* Projects Section */}
              <div className="border-t border-gray-200 pt-4">
                <div className="flex justify-between items-center mb-3">
                  <label className="block text-sm font-medium text-gray-700">
                    Projects
                  </label>
                  <button
                    onClick={() => addProject(experience.id)}
                    className="flex items-center gap-1 px-2 py-1 text-xs bg-green-50 text-green-600 rounded hover:bg-green-100 transition-colors"
                  >
                    <Plus size={12} />
                    Add Project
                  </button>
                </div>

                <div className="space-y-3">
                  {experience.projects.map((project) => (
                    <div key={project.id} className="p-3 bg-gray-50 rounded-lg relative">
                      <button
                        onClick={() => removeProject(experience.id, project.id)}
                        className="absolute top-2 right-2 p-1 text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <X size={12} />
                      </button>

                      <div className="space-y-2">
                        <div>
                          <label className="block text-xs font-medium text-gray-600 mb-1">
                            Project Name *
                          </label>
                          <input
                            type="text"
                            value={project.name}
                            onChange={(e) => updateProject(experience.id, project.id, 'name', e.target.value)}
                            placeholder="E-commerce Platform"
                            className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-gray-600 mb-1">
                            Project Description *
                          </label>
                          <textarea
                            value={project.description}
                            onChange={(e) => updateProject(experience.id, project.id, 'description', e.target.value)}
                            placeholder="Developed a full-stack e-commerce platform using React and Node.js, resulting in 40% increase in sales"
                            rows={2}
                            className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {experience.projects.length === 0 && (
                  <p className="text-xs text-gray-500 italic">No projects added yet. Click "Add Project" to showcase your work.</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description *
                </label>
                <textarea
                  value={experience.description}
                  onChange={(e) => updateExperience(experience.id, 'description', e.target.value)}
                  placeholder="• Developed and maintained web applications using React and Node.js&#10;• Collaborated with cross-functional teams to deliver high-quality software&#10;• Improved application performance by 30% through code optimization"
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
                />
                <p className="text-xs text-gray-500 mt-1">Use bullet points (•) to list achievements</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};