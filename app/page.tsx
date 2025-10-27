"use client";

import userService from "@/services/userService";
import { IUser } from "@/types/user.type";
import { useEffect, useState } from "react";

export default function Home() {
  const [users, setUsers] = useState<IUser[]>([]);

  useEffect(() => {
    let isMounted = true;

    const fetchUsers = async () => {
      try {
        const data = await userService.getAllUsers();
        if (isMounted) {
          setUsers(data);
          console.log(data);
        }
      } catch (error) {
        console.error("Error fetching users in component:", error);
      }
    };

    fetchUsers();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div>
      Users count: <span>{users.length}</span>
      <div>
        {users.map((user) => (
          <div key={user._id}>
            <p>{user.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
