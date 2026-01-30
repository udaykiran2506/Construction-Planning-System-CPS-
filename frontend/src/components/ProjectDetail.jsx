import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

function ProjectDetail() {
    const { id } = useParams();
    const [project, setProject] = useState(null);
    const [estimates, setEstimates] = useState([]);
    const [schedules, setSchedules] = useState([]);
    const [resources, setResources] = useState([]);
    const [loading, setLoading] = useState(false);
    const [activeTab, setActiveTab] = useState('overview');

    // Edit states
    const [editingEstimate, setEditingEstimate] = useState(null);
    const [editingSchedule, setEditingSchedule] = useState(null);
    const [editingResource, setEditingResource] = useState(null);

    useEffect(() => {
        fetchProjectData();
    }, [id]);

    const fetchProjectData = async () => {
        try {
            const [projRes, estRes, schedRes, resRes] = await Promise.all([
                axios.get(`http://localhost:8000/projects/${id}`),
                axios.get(`http://localhost:8000/projects/${id}/estimates`),
                axios.get(`http://localhost:8000/projects/${id}/schedules`),
                axios.get(`http://localhost:8000/projects/${id}/resources`)
            ]);
            setProject(projRes.data);
            setEstimates(estRes.data);
            setSchedules(schedRes.data);
            setResources(resRes.data);
        } catch (error) {
            console.error("Error fetching project data:", error);
        }
    };

    const formatDateTime = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleString('en-IN', {
            timeZone: 'Asia/Kolkata',
            dateStyle: 'medium',
            timeStyle: 'short'
        });
    };

    const generate = async (type) => {
        setLoading(true);
        try {
            if (type === 'estimate') await axios.post(`http://localhost:8000/projects/${id}/generate-estimate/`);
            if (type === 'schedule') await axios.post(`http://localhost:8000/projects/${id}/generate-schedule/`);
            if (type === 'resources') await axios.post(`http://localhost:8000/projects/${id}/generate-resources/`);
            await fetchProjectData();
        } catch (error) {
            console.error(`Error generating ${type}:`, error);
            alert(`Failed to generate ${type}. Check console for details.`);
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteEstimate = async (estimateId) => {
        if (window.confirm('Are you sure you want to delete this estimate?')) {
            try {
                await axios.delete(`http://localhost:8000/estimates/${estimateId}`);
                setEstimates(estimates.filter(e => e.id !== estimateId));
            } catch (error) {
                console.error("Error deleting estimate:", error);
                alert('Failed to delete estimate.');
            }
        }
    };

    const handleDeleteSchedule = async (scheduleId) => {
        if (window.confirm('Are you sure you want to delete this schedule?')) {
            try {
                await axios.delete(`http://localhost:8000/schedules/${scheduleId}`);
                setSchedules(schedules.filter(s => s.id !== scheduleId));
            } catch (error) {
                console.error("Error deleting schedule:", error);
                alert('Failed to delete schedule.');
            }
        }
    };

    const handleDeleteResource = async (resourceId) => {
        if (window.confirm('Are you sure you want to delete this resource plan?')) {
            try {
                await axios.delete(`http://localhost:8000/resources/${resourceId}`);
                setResources(resources.filter(r => r.id !== resourceId));
            } catch (error) {
                console.error("Error deleting resource:", error);
                alert('Failed to delete resource.');
            }
        }
    };

    // Edit handlers
    const handleEditEstimate = (estimate) => {
        setEditingEstimate({ ...estimate });
    };

    const handleSaveEstimate = async () => {
        try {
            await axios.patch(`http://localhost:8000/estimates/${editingEstimate.id}`, {
                total_cost: editingEstimate.total_cost,
                breakdown: editingEstimate.breakdown
            });
            await fetchProjectData();
            setEditingEstimate(null);
        } catch (error) {
            console.error("Error updating estimate:", error);
            alert('Failed to update estimate.');
        }
    };

    const handleEditSchedule = (schedule) => {
        setEditingSchedule({ ...schedule });
    };

    const handleSaveSchedule = async () => {
        try {
            await axios.patch(`http://localhost:8000/schedules/${editingSchedule.id}`, {
                timeline: editingSchedule.timeline
            });
            await fetchProjectData();
            setEditingSchedule(null);
        } catch (error) {
            console.error("Error updating schedule:", error);
            alert('Failed to update schedule.');
        }
    };

    const handleEditResource = (resource) => {
        setEditingResource({ ...resource });
    };

    const handleSaveResource = async () => {
        try {
            await axios.patch(`http://localhost:8000/resources/${editingResource.id}`, {
                resources: editingResource.resources
            });
            await fetchProjectData();
            setEditingResource(null);
        } catch (error) {
            console.error("Error updating resource:", error);
            alert('Failed to update resource.');
        }
    };

    if (!project) return <div className="text-center py-10">Loading...</div>;

    return (
        <div>
            <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 mb-6">
                <h1 className="text-3xl font-bold text-slate-900 mb-2">{project.name}</h1>
                <p className="text-slate-500 mb-4">{project.location}</p>
                <p className="text-slate-700 whitespace-pre-wrap">{project.description}</p>
            </div>

            <div className="flex space-x-4 mb-6 border-b border-slate-200">
                {['overview', 'estimates', 'schedule', 'resources'].map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`pb-2 px-4 font-medium capitalize transition-colors ${activeTab === tab ? 'border-b-2 border-blue-600 text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {activeTab === 'overview' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-blue-50 p-6 rounded-lg border border-blue-100">
                        <h3 className="font-semibold text-blue-900 mb-2">Cost Estimates</h3>
                        <p className="text-3xl font-bold text-blue-700">{estimates.length}</p>
                        <button onClick={() => setActiveTab('estimates')} className="text-sm text-blue-600 hover:underline mt-2">View Details</button>
                    </div>
                    <div className="bg-green-50 p-6 rounded-lg border border-green-100">
                        <h3 className="font-semibold text-green-900 mb-2">Schedules Generated</h3>
                        <p className="text-3xl font-bold text-green-700">{schedules.length}</p>
                        <button onClick={() => setActiveTab('schedule')} className="text-sm text-green-600 hover:underline mt-2">View Details</button>
                    </div>
                    <div className="bg-purple-50 p-6 rounded-lg border border-purple-100">
                        <h3 className="font-semibold text-purple-900 mb-2">Resource Plans</h3>
                        <p className="text-3xl font-bold text-purple-700">{resources.length}</p>
                        <button onClick={() => setActiveTab('resources')} className="text-sm text-purple-600 hover:underline mt-2">View Details</button>
                    </div>
                </div>
            )}

            {activeTab === 'estimates' && (
                <div>
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-bold text-slate-800">Cost Estimates</h2>
                        <button onClick={() => generate('estimate')} disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50">
                            {loading ? 'Generating...' : 'Generate AI Estimate'}
                        </button>
                    </div>
                    <div className="space-y-6">
                        {estimates.map((est) => (
                            <div key={est.id} className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                                <div className="flex justify-between mb-4 border-b border-slate-100 pb-2">
                                    <h3 className="font-bold text-lg">Estimate #{est.id}</h3>
                                    <div className="flex items-center gap-2">
                                        {editingEstimate?.id === est.id ? (
                                            <>
                                                <button onClick={handleSaveEstimate} className="px-3 py-1 bg-green-500 hover:bg-green-600 text-white rounded text-xs font-medium">Save</button>
                                                <button onClick={() => setEditingEstimate(null)} className="px-3 py-1 bg-gray-500 hover:bg-gray-600 text-white rounded text-xs font-medium">Cancel</button>
                                            </>
                                        ) : (
                                            <>
                                                <button onClick={() => handleEditEstimate(est)} className="px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded text-xs font-medium">Edit</button>
                                                <button onClick={() => handleDeleteEstimate(est.id)} className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded text-xs font-medium">Delete</button>
                                            </>
                                        )}
                                        <span className="text-slate-500 text-sm">{formatDateTime(est.created_at)}</span>
                                    </div>
                                </div>
                                {editingEstimate?.id === est.id ? (
                                    <div>
                                        <input
                                            type="text"
                                            value={editingEstimate.total_cost}
                                            onChange={(e) => setEditingEstimate({ ...editingEstimate, total_cost: e.target.value })}
                                            className="text-2xl font-bold text-slate-800 mb-4 w-full border border-slate-300 rounded px-2 py-1"
                                        />
                                        <textarea
                                            value={JSON.stringify(editingEstimate.breakdown, null, 2)}
                                            onChange={(e) => {
                                                try {
                                                    setEditingEstimate({ ...editingEstimate, breakdown: JSON.parse(e.target.value) });
                                                } catch (err) {
                                                    // Invalid JSON, ignore
                                                }
                                            }}
                                            className="w-full h-64 border border-slate-300 rounded px-2 py-1 font-mono text-sm"
                                        />
                                    </div>
                                ) : (
                                    <>
                                        <p className="text-2xl font-bold text-slate-800 mb-4">Total: {est.total_cost}</p>
                                        {est.breakdown && (
                                            <table className="w-full text-left text-sm">
                                                <thead>
                                                    <tr className="bg-slate-50 text-slate-600">
                                                        <th className="p-2 rounded-l">Category</th>
                                                        <th className="p-2">Details</th>
                                                        <th className="p-2 rounded-r">Cost</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {est.breakdown.map((item, idx) => (
                                                        <tr key={idx} className="border-b border-slate-50 last:border-0">
                                                            <td className="p-2 font-medium">{item.category}</td>
                                                            <td className="p-2 text-slate-600">{item.details}</td>
                                                            <td className="p-2 font-mono">{item.cost}</td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        )}
                                    </>
                                )}
                            </div>
                        ))}
                        {estimates.length === 0 && <p className="text-slate-500 italic">No estimates generated yet.</p>}
                    </div>
                </div>
            )}

            {activeTab === 'schedule' && (
                <div>
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-bold text-slate-800">Project Schedule</h2>
                        <button onClick={() => generate('schedule')} disabled={loading} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 disabled:opacity-50">
                            {loading ? 'Generating...' : 'Generate AI Schedule'}
                        </button>
                    </div>
                    <div className="space-y-6">
                        {schedules.map((sched) => (
                            <div key={sched.id} className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                                <div className="flex justify-between mb-4 border-b border-slate-100 pb-2">
                                    <h3 className="font-bold text-lg">Schedule #{sched.id}</h3>
                                    <div className="flex items-center gap-2">
                                        {editingSchedule?.id === sched.id ? (
                                            <>
                                                <button onClick={handleSaveSchedule} className="px-3 py-1 bg-green-500 hover:bg-green-600 text-white rounded text-xs font-medium">Save</button>
                                                <button onClick={() => setEditingSchedule(null)} className="px-3 py-1 bg-gray-500 hover:bg-gray-600 text-white rounded text-xs font-medium">Cancel</button>
                                            </>
                                        ) : (
                                            <>
                                                <button onClick={() => handleEditSchedule(sched)} className="px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded text-xs font-medium">Edit</button>
                                                <button onClick={() => handleDeleteSchedule(sched.id)} className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded text-xs font-medium">Delete</button>
                                            </>
                                        )}
                                        <span className="text-slate-500 text-sm">{formatDateTime(sched.created_at)}</span>
                                    </div>
                                </div>
                                {editingSchedule?.id === sched.id ? (
                                    <textarea
                                        value={JSON.stringify(editingSchedule.timeline, null, 2)}
                                        onChange={(e) => {
                                            try {
                                                setEditingSchedule({ ...editingSchedule, timeline: JSON.parse(e.target.value) });
                                            } catch (err) {
                                                // Invalid JSON
                                            }
                                        }}
                                        className="w-full h-64 border border-slate-300 rounded px-2 py-1 font-mono text-sm"
                                    />
                                ) : (
                                    sched.timeline && (
                                        <div className="space-y-4">
                                            {sched.timeline.map((phase, idx) => (
                                                <div key={idx} className="relative pl-6 border-l-2 border-slate-200">
                                                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-100 border-2 border-blue-500"></div>
                                                    <h4 className="font-bold text-slate-800">{phase.phase}</h4>
                                                    <p className="text-sm text-slate-500 mb-1">Duration: {phase.duration} (Week {phase.start_week} - {phase.end_week})</p>
                                                    <ul className="list-disc list-inside text-sm text-slate-600 ml-2">
                                                        {phase.tasks && phase.tasks.map((task, tIdx) => (
                                                            <li key={tIdx}>{task}</li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            ))}
                                        </div>
                                    )
                                )}
                            </div>
                        ))}
                        {schedules.length === 0 && <p className="text-slate-500 italic">No schedules generated yet.</p>}
                    </div>
                </div>
            )}

            {activeTab === 'resources' && (
                <div>
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-bold text-slate-800">Resource Plan</h2>
                        <button onClick={() => generate('resources')} disabled={loading} className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 disabled:opacity-50">
                            {loading ? 'Generating...' : 'Generate AI Resources'}
                        </button>
                    </div>
                    <div className="space-y-6">
                        {resources.map((res) => (
                            <div key={res.id} className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                                <div className="flex justify-between mb-4 border-b border-slate-100 pb-2">
                                    <h3 className="font-bold text-lg">Resource Plan #{res.id}</h3>
                                    <div className="flex items-center gap-2">
                                        {editingResource?.id === res.id ? (
                                            <>
                                                <button onClick={handleSaveResource} className="px-3 py-1 bg-green-500 hover:bg-green-600 text-white rounded text-xs font-medium">Save</button>
                                                <button onClick={() => setEditingResource(null)} className="px-3 py-1 bg-gray-500 hover:bg-gray-600 text-white rounded text-xs font-medium">Cancel</button>
                                            </>
                                        ) : (
                                            <>
                                                <button onClick={() => handleEditResource(res)} className="px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded text-xs font-medium">Edit</button>
                                                <button onClick={() => handleDeleteResource(res.id)} className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded text-xs font-medium">Delete</button>
                                            </>
                                        )}
                                        <span className="text-slate-500 text-sm">{formatDateTime(res.created_at)}</span>
                                    </div>
                                </div>
                                {editingResource?.id === res.id ? (
                                    <textarea
                                        value={JSON.stringify(editingResource.resources, null, 2)}
                                        onChange={(e) => {
                                            try {
                                                setEditingResource({ ...editingResource, resources: JSON.parse(e.target.value) });
                                            } catch (err) {
                                                // Invalid JSON
                                            }
                                        }}
                                        className="w-full h-64 border border-slate-300 rounded px-2 py-1 font-mono text-sm"
                                    />
                                ) : (
                                    res.resources && (
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {res.resources.map((category, idx) => (
                                                <div key={idx} className="bg-slate-50 p-4 rounded border border-slate-100">
                                                    <h4 className="font-bold text-slate-700 mb-2">{category.type}</h4>
                                                    <ul className="list-disc list-inside text-sm text-slate-600">
                                                        {category.items && category.items.map((item, iIdx) => (
                                                            <li key={iIdx}>{item}</li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            ))}
                                        </div>
                                    )
                                )}
                            </div>
                        ))}
                        {resources.length === 0 && <p className="text-slate-500 italic">No resources generated yet.</p>}
                    </div>
                </div>
            )}
        </div>
    );
}

export default ProjectDetail;
