import api from "../../api/axios";

export const getPackages = async () => {
  const res = await api.get("/packages");
  return res.data;
};

export const searchPackages = async (query) => {
  const res = await api.get("/search/packages", {
    params: { q: query },
  });

  const data = res.data;

  if (Array.isArray(data)) {
    return data;
  }

  if (Array.isArray(data?.results)) {
    return data.results;
  }

  if (Array.isArray(data?.data)) {
    return data.data;
  }

  if (Array.isArray(data?.packages)) {
    return data.packages;
  }

  return [];
};

export const getPackage = async (id) => {
  const res = await api.get(`/packages/${id}`);
  return res.data;
};

export const createPackage = async (formData) => {
  const res = await api.post("/packages/add", formData);
  return res.data;
};

export const updatePackage = async (id, formData) => {
  const res = await api.put(`/packages/${id}`, formData);
  return res.data;
};

export const deletePackage = async (id) => {
  const res = await api.delete(`/packages/${id}`);
  return res.data;
};
