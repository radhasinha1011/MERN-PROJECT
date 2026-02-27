import API from "./api";

export const getStudents = () => API.get("/students");
export const createStudent = (data) => API.post("/students/add", data);
export const deleteStudent = (id) => API.delete(`/students/${id}`);