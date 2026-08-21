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

export const ideaService = {
  // Get ideas with search, domain, status, sort, page, limit
  getIdeas: async (queryParams = {}) => {
    const params = new URLSearchParams();
    Object.keys(queryParams).forEach((key) => {
      if (queryParams[key] !== undefined && queryParams[key] !== null && queryParams[key] !== '') {
        params.append(key, queryParams[key]);
      }
    });

    const queryString = params.toString() ? `?${params.toString()}` : '';
    const response = await fetch(`${API_BASE_URL}/ideas${queryString}`);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Failed to fetch ideas');
    }

    return await response.json();
  },

  // Get single idea by ID
  getIdeaById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/ideas/${id}`);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Failed to fetch idea details');
    }

    return await response.json();
  },

  // Create a new idea
  createIdea: async (ideaData, token) => {
    const response = await fetch(`${API_BASE_URL}/ideas`, {
      method: 'POST',
      headers: getHeaders(token),
      body: JSON.stringify(ideaData)
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Failed to create idea');
    }

    return await response.json();
  },

  // Update an existing idea
  updateIdea: async (id, ideaData, token) => {
    const response = await fetch(`${API_BASE_URL}/ideas/${id}`, {
      method: 'PUT',
      headers: getHeaders(token),
      body: JSON.stringify(ideaData)
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Failed to update idea');
    }

    return await response.json();
  },

  // Delete an idea
  deleteIdea: async (id, token) => {
    const response = await fetch(`${API_BASE_URL}/ideas/${id}`, {
      method: 'DELETE',
      headers: getHeaders(token)
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Failed to delete idea');
    }

    return await response.json();
  },

  // Vote for an idea
  voteIdea: async (id, token) => {
    const response = await fetch(`${API_BASE_URL}/ideas/${id}/vote`, {
      method: 'POST',
      headers: getHeaders(token)
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Failed to vote');
    }

    return await response.json();
  }
};
