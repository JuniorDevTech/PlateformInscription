import api from "../../services/api";

export const submitApplication = (formData) => {
  return api.post("/applications", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};
