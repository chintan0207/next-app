import axios from "axios";
import { IUser } from "@/types/user.type";

const API_URL = "/api/user";

const userService = {
  getAllUsers: async (): Promise<IUser[]> => {
    try {
      const response = await axios.get<IUser[]>(API_URL);
      return response.data;
    } catch (error) {
      console.error("Error fetching users:", error);
      throw error;
    }
  },
  getUserById: async (id: string): Promise<IUser> => {
    try {
      const response = await axios.get<IUser>(`${API_URL}/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching user with id ${id}:`, error);
      throw error;
    }
  },
  createUser: async (
    userData: Omit<IUser, "_id" | "createdAt" | "updatedAt">
  ): Promise<IUser> => {
    try {
      const response = await axios.post<IUser>(API_URL, userData);
      return response.data;
    } catch (error) {
      console.error("Error creating user:", error);
      throw error;
    }
  },
};

export default userService;
