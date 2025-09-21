
import React, { useState, useCallback } from 'react';
import { OMRResult, Tab } from './types';
import { generateMockResult } from './services/omrProcessor';
import FileUpload from './components/FileUpload';
import ResultsDashboard from './components/ResultsDashboard';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import ExportData from './components/ExportData';
import { UploadIcon, ChartPieIcon, TableIcon, DownloadIcon } from './components/Icons';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.Upload);
  const [results, setResults] = useState<OMRResult[]>([]);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleFilesProcess = useCallback(async (files: FileList) => {
    setProcessing(true);
    setProgress(0);
    const newResults: OMRResult[] = [];
    const totalFiles = files.length;

    for (let i = 0; i < totalFiles; i++) {
      const file = files[i];
      // Simulate processing delay
      await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 500));
      const result = generateMockResult(file.name);
      newResults.push(result);
      setProgress(((i + 1) / totalFiles) * 100);
    }

    setResults(prevResults => [...prevResults, ...newResults]);
    setProcessing(false);
    setActiveTab(Tab.Results);
  }, []);

  const renderTabContent = () => {
    switch (activeTab) {
      case Tab.Upload:
        return <FileUpload onProcess={handleFilesProcess} processing={processing} progress={progress} />;
      case Tab.Results:
        return <ResultsDashboard results={results} />;
      case Tab.Analytics:
        return <AnalyticsDashboard results={results} />;
      case Tab.Export:
        return <ExportData results={results} />;
      default:
        return null;
    }
  };

  const navItems = [
    { id: Tab.Upload, label: 'Upload & Process', icon: <UploadIcon /> },
    { id: Tab.Results, label: 'Results Dashboard', icon: <TableIcon /> },
    { id: Tab.Analytics, label: 'Analytics', icon: <ChartPieIcon /> },
    { id: Tab.Export, label: 'Export Data', icon: <DownloadIcon /> },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white font-sans">
      <div className="container mx-auto p-4 md:p-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">OMR Evaluation System</h1>
          <p className="text-lg md:text-xl text-indigo-200 mt-2">Automated Scoring & In-depth Analytics</p>
        </header>

        <main className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-4 md:p-6 min-h-[600px]">
          <nav className="flex flex-wrap items-center justify-center border-b border-white/20 mb-6">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-4 py-3 text-sm md:text-base font-medium rounded-t-lg transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-300 ${
                  activeTab === item.id 
                    ? 'bg-white/20 text-white border-b-2 border-indigo-400' 
                    : 'text-indigo-200 hover:bg-white/10'
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </nav>
          <div className="transition-opacity duration-500 ease-in-out">
            {renderTabContent()}
          </div>
        </main>
        <footer className="text-center mt-8 text-indigo-200 text-sm">
          <p>&copy; {new Date().getFullYear()} Innomatics Research Labs. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
