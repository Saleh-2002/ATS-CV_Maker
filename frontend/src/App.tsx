import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Download, FileText, LogOut } from 'lucide-react';
import { CVData, Template } from './types/cv';
import { PersonalInfoForm } from './components/PersonalInfoForm';
import { EducationForm } from './components/EducationForm';
import { ExperienceForm } from './components/ExperienceForm';
import { SkillsForm } from './components/SkillsForm';
import { CertificationsForm } from './components/CertificationsForm';
import { LanguagesForm } from './components/LanguagesForm';
import { CVPreview } from './components/CVPreview';
import { TemplateSelector } from './components/TemplateSelector';
import { PaywallModal } from './components/PaywallModal';
import { LoginPage } from './components/LoginPage';
import { SignupPage } from './components/SignupPage';
import { ProtectedRoute } from './components/ProtectedRoute';
import { useAuth } from './hooks/useAuth';

const templates: Template[] = [
  {
    id: 'classic',
    name: 'Classic Professional',
    description: 'Traditional format preferred by most ATS systems'
  },
  {
    id: 'modern',
    name: 'Modern Clean',
    description: 'Contemporary design with subtle styling'
  }
];

const CVBuilder: React.FC = () => {
  const { user, logout } = useAuth();
  const [cvData, setCvData] = useState<CVData>({
    personalInfo: {
      name: '',
      email: '',
      phone: '',
      location: '',
      summary: ''
    },
    education: [],
    experience: [],
    skills: [],
    certifications: [],
    languages: []
  });

  const [selectedTemplate, setSelectedTemplate] = useState<Template>(templates[0]);
  const [showPaywall, setShowPaywall] = useState(false);
  const [hasPurchased, setHasPurchased] = useState(false);

  const updatePersonalInfo = (personalInfo: CVData['personalInfo']) => {
    setCvData(prev => ({ ...prev, personalInfo }));
  };

  const updateEducation = (education: CVData['education']) => {
    setCvData(prev => ({ ...prev, education }));
  };

  const updateExperience = (experience: CVData['experience']) => {
    setCvData(prev => ({ ...prev, experience }));
  };

  const updateSkills = (skills: CVData['skills']) => {
    setCvData(prev => ({ ...prev, skills }));
  };

  const updateCertifications = (certifications: CVData['certifications']) => {
    setCvData(prev => ({ ...prev, certifications }));
  };

  const updateLanguages = (languages: CVData['languages']) => {
    setCvData(prev => ({ ...prev, languages }));
  };

  const handleDownload = () => {
    if (hasPurchased) {
      // In a real implementation, this would generate and download a PDF
      alert('Download functionality would be implemented here. This would generate a PDF of your CV using a library like jsPDF or Puppeteer.');
    } else {
      setShowPaywall(true);
    }
  };

  const handlePurchase = () => {
    // In a real implementation, this would integrate with a payment processor
    // For demo purposes, we'll simulate a successful purchase
    setHasPurchased(true);
    setShowPaywall(false);
    alert('Payment successful! You can now download your CV.');
  };

  const handlePrint = () => {
    const printContent = document.getElementById('cv-preview');
    if (printContent) {
      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.write(`
          <html>
            <head>
              <title>CV Preview</title>
              <style>
                body { margin: 0; padding: 20px; font-family: Arial, sans-serif; }
                @media print {
                  body { margin: 0; padding: 0; }
                  .no-print { display: none; }
                }
              </style>
            </head>
            <body>
              ${printContent.innerHTML}
            </body>
          </html>
        `);
        printWindow.document.close();
        printWindow.print();
        printWindow.close();
      }
    }
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <FileText className="w-8 h-8 text-blue-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">ATS CV Builder</h1>
                <p className="text-sm text-gray-600">Create ATS-friendly resumes that get noticed</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden sm:block text-sm text-gray-600">
                Welcome, <span className="font-medium">{user?.name}</span>
              </div>
              <button
                onClick={handleLogout}
                className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                title="Logout"
              >
                <LogOut size={20} />
              </button>
              <button
                onClick={handlePrint}
                className="px-4 py-2 text-sm border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Print Preview
              </button>
              <button
                onClick={handleDownload}
                className={`flex items-center gap-2 px-6 py-2 rounded-lg font-medium shadow-sm transition-all duration-200 ${
                  hasPurchased 
                    ? 'bg-green-600 text-white hover:bg-green-700' 
                    : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 transform hover:scale-105'
                }`}
              >
                <Download size={16} />
                {hasPurchased ? 'Download CV' : 'Download CV - $9.99'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-full mx-auto px-8 sm:px-12 lg:px-16 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Panel - Form */}
          <div className="space-y-8">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <PersonalInfoForm 
                data={cvData.personalInfo} 
                onChange={updatePersonalInfo} 
              />
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <EducationForm 
                data={cvData.education} 
                onChange={updateEducation} 
              />
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <ExperienceForm 
                data={cvData.experience} 
                onChange={updateExperience} 
              />
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <SkillsForm 
                data={cvData.skills} 
                onChange={updateSkills} 
              />
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <CertificationsForm 
                data={cvData.certifications} 
                onChange={updateCertifications} 
              />
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <LanguagesForm 
                data={cvData.languages} 
                onChange={updateLanguages} 
              />
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <TemplateSelector
                templates={templates}
                selectedTemplate={selectedTemplate}
                onTemplateChange={setSelectedTemplate}
              />
            </div>
          </div>

          {/* Right Panel - Preview */}
          <div className="lg:sticky lg:top-8 lg:h-[calc(100vh-4rem)] lg:overflow-hidden">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 h-full">
              <div className="p-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-900">CV Preview</h2>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>Live Preview</span>
                  </div>
                </div>
              </div>
              <div className="h-[calc(100%-4rem)] overflow-y-auto">
                <CVPreview data={cvData} template={selectedTemplate} />
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Download Button */}
        <div className="lg:hidden fixed bottom-6 right-6">
          <button
            onClick={handleDownload}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium shadow-lg transition-all duration-200 ${
              hasPurchased 
                ? 'bg-green-600 text-white hover:bg-green-700' 
                : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 transform hover:scale-105'
            }`}
          >
            <Download size={20} />
            {hasPurchased ? 'Download' : '$9.99'}
          </button>
        </div>
      </div>

      {/* Help Text */}
      <div className="max-w-full mx-auto px-8 sm:px-12 lg:px-16 py-8">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-3">ATS-Friendly CV Tips</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-800">
            <div>
              <h4 className="font-medium mb-2">✓ What ATS Systems Love:</h4>
              <ul className="space-y-1 list-disc list-inside">
                <li>Clear section headings</li>
                <li>Standard fonts and formatting</li>
                <li>Keywords from job descriptions</li>
                <li>Consistent date formats</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2">✗ What to Avoid:</h4>
              <ul className="space-y-1 list-disc list-inside">
                <li>Images, graphics, or logos</li>
                <li>Complex tables or columns</li>
                <li>Unusual fonts or formatting</li>
                <li>Headers and footers</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Paywall Modal */}
      <PaywallModal 
        isOpen={showPaywall}
        onClose={() => setShowPaywall(false)}
        onPurchase={handlePurchase}
      />
    </div>
  );
};

function App() {
  const auth = useAuth();

  return (
    <Router>
      <Routes>
        <Route 
          path="/login" 
          element={
            auth.isAuthenticated ? (
              <Navigate to="/" replace />
            ) : (
              <LoginPage onLogin={auth.login} isLoading={auth.isLoading} />
            )
          } 
        />
        <Route 
          path="/signup" 
          element={
            auth.isAuthenticated ? (
              <Navigate to="/" replace />
            ) : (
              <SignupPage onSignup={auth.signup} isLoading={auth.isLoading} />
            )
          } 
        />
        <Route 
          path="/" 
          element={
            <ProtectedRoute isAuthenticated={auth.isAuthenticated} isLoading={auth.isLoading}>
              <CVBuilder />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </Router>
  );
}

export default App;