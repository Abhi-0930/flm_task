import { useState } from 'react';

function CompanyList({ companies, onRefresh }) {
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});

  const handleEdit = (company) => {
    setEditingId(company._id);
    setEditForm({
      name: company.name,
      industry: company.industry || '',
      location: company.location || '',
      size: company.size || '',
      foundedYear: company.foundedYear || '',
      website: company.website || '',
      description: company.description || ''
    });
  };

  const handleUpdate = async () => {
    try {
      const response = await fetch(`http://localhost:4000/api/companies/${editingId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editForm)
      });
      
      if (response.ok) {
        setEditingId(null);
        setEditForm({});
        onRefresh();
      }
    } catch (error) {
      console.error('Error updating company:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this company?')) {
      try {
        const response = await fetch(`http://localhost:4000/api/companies/${id}`, {
          method: 'DELETE'
        });
        
        if (response.ok) {
          onRefresh();
        }
      } catch (error) {
        console.error('Error deleting company:', error);
      }
    }
  };

  if (companies.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500 text-lg">No companies found</div>
        <p className="text-gray-400 mt-2">Try adjusting your filters or add a new company</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {companies.map((company) => (
        <div key={company._id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 overflow-hidden">
          {editingId === company._id ? (
            <div className="p-6">
              <input
                type="text"
                value={editForm.name}
                onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                className="w-full mb-3 px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                placeholder="Company name"
              />
              <input
                type="text"
                value={editForm.industry}
                onChange={(e) => setEditForm({...editForm, industry: e.target.value})}
                className="w-full mb-3 px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                placeholder="Industry"
              />
              <input
                type="text"
                value={editForm.location}
                onChange={(e) => setEditForm({...editForm, location: e.target.value})}
                className="w-full mb-3 px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                placeholder="Location"
              />
              <textarea
                value={editForm.description}
                onChange={(e) => setEditForm({...editForm, description: e.target.value})}
                className="w-full mb-4 px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                placeholder="Description"
                rows="3"
              />
              <div className="flex gap-2">
                <button
                  onClick={handleUpdate}
                  className="flex-1 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                >
                  Save
                </button>
                <button
                  onClick={() => setEditingId(null)}
                  className="flex-1 bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-semibold text-gray-800 truncate">{company.name}</h3>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(company)}
                      className="text-blue-600 hover:text-blue-800 p-1"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    <button
                      onClick={() => handleDelete(company._id)}
                      className="text-red-600 hover:text-red-800 p-1"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
                
                <div className="space-y-2 text-sm text-gray-600">
                  {company.industry && (
                    <div className="flex items-center gap-2">
                      <span className="text-gray-400">🏭</span>
                      <span>{company.industry}</span>
                    </div>
                  )}
                  {company.location && (
                    <div className="flex items-center gap-2">
                      <span className="text-gray-400">📍</span>
                      <span>{company.location}</span>
                    </div>
                  )}
                  {company.size && (
                    <div className="flex items-center gap-2">
                      <span className="text-gray-400">👥</span>
                      <span>{company.size} employees</span>
                    </div>
                  )}
                  {company.foundedYear && (
                    <div className="flex items-center gap-2">
                      <span className="text-gray-400">📅</span>
                      <span>Founded {company.foundedYear}</span>
                    </div>
                  )}
                  {company.website && (
                    <div className="flex items-center gap-2">
                      <span className="text-gray-400">🌐</span>
                      <a href={company.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                        {company.website}
                      </a>
                    </div>
                  )}
                </div>
                
                {company.description && (
                  <p className="mt-4 text-gray-700 text-sm line-clamp-3">{company.description}</p>
                )}
              </div>
              
              <div className="px-6 py-3 bg-gray-50 border-t border-gray-200">
                <div className="text-xs text-gray-500">
                  Created: {new Date(company.createdAt).toLocaleDateString()}
                </div>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default CompanyList;
