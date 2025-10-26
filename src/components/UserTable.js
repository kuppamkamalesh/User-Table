import React from "react";

const UserTable = ({ users, sortConfig, setSortConfig }) => {
  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  return (
    <div>
      {/* Sort Buttons */}
      <div style={{ marginBottom: "10px", display: "flex", gap: "10px" }}>
        <button onClick={() => handleSort("full_name")}>
          Sort by Name{" "}
          {sortConfig.key === "full_name"
            ? sortConfig.direction === "asc"
              ? "↑"
              : "↓"
            : ""}
        </button>
        <button onClick={() => handleSort("email")}>
          Sort by Email{" "}
          {sortConfig.key === "email"
            ? sortConfig.direction === "asc"
              ? "↑"
              : "↓"
            : ""}
        </button>
      </div>

      <table
        style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}
      >
        <thead>
          <tr>
            <th style={{ border: "1px solid #ccc", padding: "10px" }}>
              Avatar
            </th>
            <th style={{ border: "1px solid #ccc", padding: "10px" }}>
              Full Name
            </th>
            <th style={{ border: "1px solid #ccc", padding: "10px" }}>Email</th>
          </tr>
        </thead>
        <tbody>
          {users.length > 0 ? (
            users.map((user) => (
              <tr key={user.id}>
                <td style={{ border: "1px solid #ccc", padding: "10px" }}>
                  <img
                    src={user.avatar}
                    alt={user.first_name}
                    style={{ width: "50px", borderRadius: "50%" }}
                  />
                </td>
                <td style={{ border: "1px solid #ccc", padding: "10px" }}>
                  {user.first_name} {user.last_name}
                </td>
                <td style={{ border: "1px solid #ccc", padding: "10px" }}>
                  {user.email}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3" style={{ textAlign: "center", padding: "20px" }}>
                No data available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;
