const API_BASE_URL = 'http://localhost:5000/api';

const getHeaders = (token) => {
  const authToken = token || localStorage.getItem('campus_hub_token');
  const headers = {
    'Content-Type': 'application/json'
  };
  if (authToken) {
    headers['Authorization'] = `Bearer ${authToken}`;
  }
  return headers;
};

export const dashboardService = {
  // Public basic statistics
  getStatistics: async () => {
    const response = await fetch(`${API_BASE_URL}/dashboard/statistics`);
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Failed to fetch statistics');
    }
    return await response.json();
  },

  // Detailed admin dashboard metrics, distributions, top voted, recent submissions
  getAdminDashboardData: async (token) => {
    const response = await fetch(`${API_BASE_URL}/dashboard/admin`, {
      headers: getHeaders(token)
    });
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Failed to fetch admin dashboard data');
    }
    return await response.json();
  }
};
