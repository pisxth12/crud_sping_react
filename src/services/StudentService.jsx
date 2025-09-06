import axios from "axios";

const API_BASE_URL = "http://localhost:8080/api/student";

export const getAllStudents = async () => {
  const response = await axios.get(API_BASE_URL);
  return response.data;
};

export const createStudent = async (student) => {
  const response = await axios.post(API_BASE_URL, student);
  return response.data;
};

export const updateStudent = async (id, student) => {
  const response = await axios.put(`${API_BASE_URL}/${id}`, student);
  return response.data;
};

export const deleteStudent = async (id) => {
  const response = await axios.delete(`${API_BASE_URL}/${id}`);
  return response.data;
};
