import axios from "axios";

const api = axios.create({
    baseURL: "https://ecochoice-ai-backend.onrender.com",
    headers: {
        "Content-Type": "application/json",
    },
});

export default api;