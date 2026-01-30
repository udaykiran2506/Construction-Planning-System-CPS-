import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function NewProject() {
    const [formData, setFormData] = useState({
        name: '',
        location: '',
        description: ''
    });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:8000/projects/', formData);
            navigate(`/project/${response.data.id}`);
        } catch (error) {
            console.error("Error creating project:", error);
        }
    };

    return (
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-sm border border-slate-200">
            <h1 className="text-2xl font-bold mb-6 text-slate-800">Create New Project</h1>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Project Name</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        placeholder="e.g. Downtown Office Complex"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Location</label>
                    <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        required
                        className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        placeholder="e.g. New York, NY"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Project Description & Requirements</label>
                    <p className="text-xs text-slate-500 mb-2">Detailed description helps the AI generate better estimates.</p>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        required
                        rows="6"
                        className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        placeholder="Describe the project scope, materials, timeline requirements, site conditions, etc..."
                    />
                </div>
                <div className="flex justify-end pt-4">
                    <button
                        type="submit"
                        className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 font-medium transition-colors shadow-sm"
                    >
                        Create Project
                    </button>
                </div>
            </form>
        </div>
    );
}

export default NewProject;
