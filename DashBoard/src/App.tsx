import DashboardLayout from './components/layout/DashboardLayout';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <div className="min-h-screen bg-[#E5E5E5] flex items-center justify-center p-4">
      <DashboardLayout>
        <Dashboard />
      </DashboardLayout>
    </div>
  )
}

export default App
