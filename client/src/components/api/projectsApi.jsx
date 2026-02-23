import axios from "axios";


const BASE_URL = "/api/projects";

export const fetchProjects = async () => {
  try {
    const response = await axios.get(BASE_URL);


    console.log(response.data)
    return response.data; // Return fetched data
  } catch (error) {
    console.error("Error fetching projects:", error);
    throw error; // Rethrow the error for handling in the component
  }
};


export const fetchProjectsById = async (id) => {
  try {
    const response = await axios.get(`/api/project/${id}`)

    return response.data
  } catch (error) {

    console.log("Error Fetching Projects By Id", error)
    return null
  }
};

export const fetchProjectLanguages = async () => {
  try {
    const response = await axios.get("/api/languages");
    return response.data;
  } catch (error) {
    console.error("Error fetching project languages:", error);
    return null;
  }
};

export const createProject = async (formData) => {
  try {
    // formData is sent because we are uploading files
    const response = await axios.post("/api/projects", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error creating project:", error);
    throw error;
  }
};
