import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function Dashboard() {
    const [projects, setProjects] = useState([]);

    useEffect(() => {
        // Fetch projects from API
        const fetchProjects = async () => {
            try {
                const response = await axios.get('http://localhost:8000/projects/');
                setProjects(response.data);
            } catch (error) {
                console.error("Error fetching projects:", error);
            }
        };
        fetchProjects();
    }, []);

    const handleDelete = async (projectId, e) => {
        e.preventDefault(); // Prevent navigation when clicking delete button
        if (window.confirm('Are you sure you want to delete this project? This will also delete all related estimates, schedules, and resources.')) {
            try {
                await axios.delete(`http://localhost:8000/projects/${projectId}`);
                // Refresh the projects list
                setProjects(projects.filter(p => p.id !== projectId));
            } catch (error) {
                console.error("Error deleting project:", error);
                alert('Failed to delete project. Please try again.');
            }
        }
    };

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6 text-slate-800">Your Projects</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project) => (
                    <Link key={project.id} to={`/project/${project.id}`} className="block relative group">
                        <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow border border-slate-200">
                            <h2 className="text-xl font-semibold mb-2 text-slate-900">{project.name}</h2>
                            <p className="text-slate-500 mb-4">{project.location}</p>
                            <p className="text-slate-600 line-clamp-3 text-sm">{project.description}</p>
                            <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between items-center text-sm text-slate-400">
                                <span>Created: {new Date(project.created_at).toLocaleDateString()}</span>
                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={(e) => handleDelete(project.id, e)}
                                        className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded text-xs font-medium transition-colors"
                                    >
                                        Delete
                                    </button>
                                    <span className="text-blue-500 font-medium">View Details &rarr;</span>
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}
                {projects.length === 0 && (
                    <div className="col-span-full text-center py-12 text-slate-500 bg-white rounded-lg border border-dashed border-slate-300">
                        <p className="text-lg">No projects found.</p>
                        <Link to="/new" className="mt-4 inline-block text-blue-600 hover:text-blue-800 font-medium">Create your first project</Link>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Dashboard;
