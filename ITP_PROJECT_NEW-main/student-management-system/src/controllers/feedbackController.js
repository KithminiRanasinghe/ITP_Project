import API from "../utils/api";

export const fetchFeedbacks = () => API.get("/teacher-feedbacks");
export const fetchFeedbackById = (id) => API.get(`/teacher-feedbacks/${id}`);
export const createFeedback = (newFeedback) =>
  API.post("/teacher-feedbacks", newFeedback);
export const updateFeedback = (id, updatedFeedback) =>
  API.put(`/teacher-feedbacks/${id}`, updatedFeedback);
export const deleteFeedback = (id) => API.delete(`/teacher-feedbacks/${id}`);
