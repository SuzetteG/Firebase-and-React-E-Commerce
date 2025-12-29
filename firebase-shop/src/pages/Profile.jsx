import { useState } from "react";
import { useAuth } from "../auth/useAuth.js";

export default function Profile() {
  const { user, profile, updateProfile, deleteAccount } = useAuth();
  const [name, setName] = useState(profile?.name || "");
  const [address, setAddress] = useState(profile?.address || "");
  const [msg, setMsg] = useState("");

  const save = async () => {
    setMsg("");
    await updateProfile({ name, address });
    setMsg("Saved!");
  };

  return (
    <div style={{ padding: 12 }}>
      <h2>Profile</h2>
      <p>Email: {user?.email}</p>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" /><br />
      <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Address" /><br />
      <button onClick={save}>Update</button>
      {msg && <p>{msg}</p>}
      <hr />
      <button onClick={deleteAccount} style={{ color: "crimson" }}>Delete Account</button>
    </div>
  );
}
