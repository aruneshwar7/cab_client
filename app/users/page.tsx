"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { cfetch } from "../utils/cfetch";

export default function UsersPage() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    async function loadUsers() {
      const res = await cfetch("http://localhost:8080/api/users?orgId=1");

      if (res.ok) {
        const data = await res.json();
        console.log("Fetched users:", data);
        setUsers(data);
      } else {
        console.log("Failed to fetch users:", res.status);
      }
    }

    loadUsers();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1 className="text-2xl font-bold mb-4">Users</h1>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {users.map((u) => (
          <div key={u.id} style={{
            padding: 15,
            border: "1px solid #ccc",
            borderRadius: 8,
            display: "flex",
            justifyContent: "space-between",
          }}>
            <div>
              <h3 className="font-semibold">{u.fullName}</h3>
              <p>Email: {u.email}</p>
              <p>Phone: {u.phone}</p>
            </div>

            <Link
              href={`/users/edit/${u.id}`}
              style={{
                background: "blue",
                color: "white",
                padding: "8px 16px",
                borderRadius: 6,
                height: 40,
              }}
            >
              Edit
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
