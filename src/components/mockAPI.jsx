import axios from "axios";

const mockAPI = axios.create({
    baseURL: 'https://6927114e26e7e41498fcd1ff.mockapi.io'}
);

export default mockAPI;