import API from "../api/api";

const toFormData = (documentData) => {
  const formData = new FormData();
  Object.entries(documentData).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      formData.append(key === "file" ? "document" : key, value);
    }
  });
  return formData;
};

// GET - get all documents
export const getDocuments = async () => {
  const response = await API.get("/documents");
  return response.data;
};

// POST - upload a new PDF document
export const uploadDocument = async (documentData) => {
  const response = await API.post("/documents/upload", toFormData(documentData));
  return response.data;
};

// GET - get single document by id
export const getDocument = async (id) => {
  const response = await API.get(`/documents/${id}`);
  return response.data;
};

// PUT - update document metadata
export const updateDocument = async (id, documentData) => {
  const response = await API.put(`/documents/${id}`, documentData);
  return response.data;
};

// DELETE - delete document
export const deleteDocument = async (id) => {
  const response = await API.delete(`/documents/${id}`);
  return response.data;
};
