import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers, clearUsers } from "../features/UserSlice";

export default function Userlist() {
  const dispatch = useDispatch();
  const { list, loading, error } = useSelector((state) => state.users);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  return (
    <div style={{ padding: 20, fontFamily: "system-ui" }}>
      <h2>User List Fetcher (Redux)</h2>

      <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
        <button onClick={() => dispatch(fetchUsers())} disabled={loading}>
          {loading ? "Refreshing..." : "Refresh"}
        </button>
        <button onClick={() => dispatch(clearUsers())} disabled={loading}>
          Clear
        </button>
      </div>

      {loading && <p>Loading users...</p>}

      {error && (
        <p style={{ color: "crimson" }}>
          Error: {error}{" "}
          <button onClick={() => dispatch(fetchUsers())}>Retry</button>
        </p>
      )}

      {!loading && !error && list.length === 0 && (
        <p>No users yet. Click Refresh.</p>
      )}

      {!loading && !error && list.length > 0 && (
        <ul style={{ lineHeight: 1.8 }}>
          {list.map((u) => (
            <li key={u.id}>
              <b>{u.name}</b> — {u.email} <br />
              <small>
                @{u.username} | {u.company?.name} | {u.address?.city}
              </small>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
