import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import NewProject from './components/NewProject';
import ProjectDetail from './components/ProjectDetail';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <nav className="bg-slate-900 text-white p-4 shadow-lg sticky top-0 z-50">
          <div className="container mx-auto flex justify-between items-center">
            <Link to="/" className="text-2xl font-bold tracking-tight text-blue-400">BuildWise</Link>
            <div className="space-x-6 font-medium">
              <Link to="/" className="hover:text-blue-300 transition-colors">Dashboard</Link>
              <Link to="/new" className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700 transition-colors">New Project</Link>
            </div>
          </div>
        </nav>
        <div className="container mx-auto p-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/new" element={<NewProject />} />
            <Route path="/project/:id" element={<ProjectDetail />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
