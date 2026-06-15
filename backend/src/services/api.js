import axios from "axios";
import API from "./api";


export const loginAdmin = async (data) => {
    const res = await API.post(
        "/auth/login",
        data
    );

    return res.data;
};

const API = axios.create({
    baseURL:
        "http://localhost:5000/api",
});

export default API;