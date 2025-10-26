import React, { useState, useEffect, useMemo } from "react";
import Pagination from "../components/Pagination";
import UserTable from "../components/UserTable";

const UserPage = () => {
  const [users, setUsers] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

  // Fetch users from API
  const fetchUsers = async (pageNumber = 1) => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://reqres.in/api/users?page=${pageNumber}`
      );
      const data = await response.json();
      setUsers(data.data || []);
      setTotalPages(data.total_pages || 1);
    } catch (error) {
      console.error("Error fetching users:", error);
      setUsers([]);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers(page);
  }, [page]);

  // Process users: smart search + sort
  const processedUsers = useMemo(() => {
    let temp = [...users];
    const q = query.toLowerCase().trim();

    if (q) {
      temp = temp.filter((u) => {
        const fullName = `${u.first_name} ${u.last_name}`.toLowerCase();
        const email = u.email.toLowerCase();

        if (q.startsWith("@")) return email.includes(q); // domain filter
        if (q.length === 1) return u.first_name.toLowerCase().startsWith(q); // first letter
        return fullName.includes(q) || email.includes(q); // general search
      });
    }

    // Sort
    if (sortConfig.key) {
      temp.sort((a, b) => {
        const aVal =
          sortConfig.key === "full_name"
            ? `${a.first_name} ${a.last_name}`.toLowerCase()
            : a[sortConfig.key].toLowerCase();
        const bVal =
          sortConfig.key === "full_name"
            ? `${b.first_name} ${b.last_name}`.toLowerCase()
            : b[sortConfig.key].toLowerCase();

        if (aVal < bVal) return sortConfig.direction === "asc" ? -1 : 1;
        if (aVal > bVal) return sortConfig.direction === "asc" ? 1 : -1;
        return 0;
      });
    }

    return temp;
  }, [users, query, sortConfig]);

  if (loading) {
    return (
      <div style={{ textAlign: "center", marginTop: "80px" }}>
        <div className="spinner"></div>
        <p>Loading users...</p>

        <style>{`
          .spinner {
            margin: 0 auto 15px;
            width: 40px;
            height: 40px;
            border: 4px solid #ccc;
            border-top-color: #007bff;
            border-radius: 50%;
            animation: spin 1s linear infinite;
          }
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "900px", margin: "20px auto", padding: "0 15px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
        User Directory
      </h1>

      {/* Unified Search Bar */}
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder='Search by name, email, "@domain", or first letter'
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "20px",
          borderRadius: "8px",
          border: "1px solid #ccc",
        }}
      />

      {/* Responsive Table */}
      <div style={{ overflowX: "auto" }}>
        <UserTable
          users={processedUsers}
          sortConfig={sortConfig}
          setSortConfig={setSortConfig}
        />
      </div>

      {/* Pagination */}
      <Pagination page={page} totalPages={totalPages} setPage={setPage} />
    </div>
  );
};

export default UserPage;
