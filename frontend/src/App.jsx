import { useState, useEffect } from 'react';
import CompanyList from './components/CompanyList';
import CompanyForm from './components/CompanyForm';
import FilterBar from './components/FilterBar';
import Header from './components/Header';

function App() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [filters, setFilters] = useState({});

  const fetchCompanies = async (filterParams = {}) => {
    try {
      setLoading(true);
      const queryString = new URLSearchParams(filterParams).toString();
      const response = await fetch(`http://localhost:4000/api/companies?${queryString}`);
      const data = await response.json();
      setCompanies(data);
    } catch (error) {
      console.error('Error fetching companies:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, []);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    fetchCompanies(newFilters);
  };

  const handleCompanyCreated = () => {
    setShowForm(false);
    fetchCompanies(filters);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header onAddClick={() => setShowForm(true)} />
      
      <div className="container mx-auto px-4 py-8">
        <FilterBar onFilterChange={handleFilterChange} />
        
        {showForm && (
          <div className="fixed inset-0 bg-gradient-to-br from-blue-900/80 via-purple-900/80 to-indigo-900/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
              <CompanyForm 
                onSuccess={handleCompanyCreated}
                onCancel={() => setShowForm(false)}
              />
            </div>
          </div>
        )}
        
        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <CompanyList companies={companies} onRefresh={fetchCompanies} />
        )}
      </div>
    </div>
  );
}

export default App
