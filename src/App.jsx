import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import JobsGrid from './components/JobsGrid';
import JobDescription from './components/JobDescription';
import ApplyPanel from './components/ApplyPanel';
import Footer from './components/Footer';
import ApplicationMethodSelector from './components/ApplicationMethodSelector';
import ResumeModal from './components/ResumeModal';
import ManualApplicationForm from './components/ManualApplicationForm';
import SuccessModal from './components/SuccessModal';
import { jobs } from './jobs';

// Main App component for Deligence Technologies Careers Portal
function App() {
  const [selectedJob, setSelectedJob] = useState(null);
  const [showMethodSelector, setShowMethodSelector] = useState(false);
  const [showResumeModal, setShowResumeModal] = useState(false);
  const [showManualForm, setShowManualForm] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Handle job card click
  const handleJobClick = (job) => {
    setSelectedJob(job);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle back to jobs
  const handleBackToJobs = () => {
    setSelectedJob(null);
  };

  // Handle apply button click
  const handleApplyClick = () => {
    setShowMethodSelector(true);
  };

  // Handle application method selection
  const handleSelectResume = () => {
    setShowMethodSelector(false);
    setShowResumeModal(true);
  };

  const handleSelectManual = () => {
    setShowMethodSelector(false);
    setShowManualForm(true);
  };

  // Handle successful application
  const handleApplicationSuccess = () => {
    setShowSuccessModal(true);
  };

  // Close all modals
  const closeAllModals = () => {
    setShowMethodSelector(false);
    setShowResumeModal(false);
    setShowManualForm(false);
    setShowSuccessModal(false);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main>
        {!selectedJob ? (
          <>
            <Hero />
            <JobsGrid jobs={jobs} onJobClick={handleJobClick} />
          </>
        ) : (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Panel - Job Description (70%) */}
              <div className="lg:col-span-2">
                <JobDescription job={selectedJob} />
              </div>
              
              {/* Right Panel - Apply Panel (30%) */}
              <div className="lg:col-span-1">
                <ApplyPanel
                  job={selectedJob}
                  onApplyClick={handleApplyClick}
                  onBackClick={handleBackToJobs}
                />
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />

      {/* Modals */}
      {showMethodSelector && (
        <ApplicationMethodSelector
          isOpen={showMethodSelector}
          onClose={() => setShowMethodSelector(false)}
          onSelectResume={handleSelectResume}
          onSelectManual={handleSelectManual}
        />
      )}

      {showResumeModal && (
        <ResumeModal
          isOpen={showResumeModal}
          onClose={() => setShowResumeModal(false)}
          job={selectedJob}
          onSuccess={handleApplicationSuccess}
        />
      )}

      {showManualForm && (
        <ManualApplicationForm
          isOpen={showManualForm}
          onClose={() => setShowManualForm(false)}
          job={selectedJob}
          onSuccess={handleApplicationSuccess}
        />
      )}

      {showSuccessModal && (
        <SuccessModal
          isOpen={showSuccessModal}
          onClose={closeAllModals}
        />
      )}
    </div>
  );
}

export default App;
