import api from "../../api/axios";

export const createContact = (payload) => api.post("/contacts", payload);
export const getContacts = () => api.get("/contacts");
export const deleteContact = (id) => api.delete(`/contacts/${id}`);