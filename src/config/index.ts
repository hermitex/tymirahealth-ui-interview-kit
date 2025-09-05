import axios from "axios";

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "/";

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

const GET = axiosInstance.get;
const POST = axiosInstance.post;
const PUT = axiosInstance.put;
const DELETE = axiosInstance.delete;

export { axiosInstance, GET, POST, PUT, DELETE };
