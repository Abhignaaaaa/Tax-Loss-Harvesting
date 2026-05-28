import React from 'react';
import { Dashboard } from './pages/Dashboard';
import { ToastContainer } from './components/Toast';

const App: React.FC = () => {
  return (
    <>
      <Dashboard />
      <ToastContainer />
    </>
  );
};

export default App;
