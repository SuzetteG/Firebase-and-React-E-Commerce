import { useEffect, useState } from "react";
import { useAuth } from "../auth/useAuth";
import { db } from "../firebase";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";

export default function Profile() {
  const { user } = useAuth();
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [status, setStatus] = useState("");
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (user && show) {
      const fetchProfile = async () => {
        const userDocRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(userDocRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          setName(data.name || "");
          setAddress(data.address || "");
          setStatus("Profile loaded.");
        } else {
          await setDoc(userDocRef, { name: "", address: "", createdAt: new Date() });
          setName("");
          setAddress("");
          setStatus("New profile created. Please fill in your details.");
        }
      };
      fetchProfile();
    }
  }, [user, show]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      setStatus("Error: Not logged in.");
      return;
    }
    const userDocRef = doc(db, "users", user.uid);
    try {
      await updateDoc(userDocRef, {
        name,
        address,
        updatedAt: new Date(),
      });
      setStatus("Profile updated successfully!");
    } catch (error) {
      setStatus("Error updating profile.");
      console.error(error);
    }
  };

  if (!user) return null;

  return (
    <div>
      <button onClick={() => setShow((s) => !s)}>
        {show ? "Hide My Profile" : "Show My Profile"}
      </button>
      {show && (
        <div id="profile-container">
          <h2>My Profile</h2>
          <form id="profile-form" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="profile-name">Name:</label>
              <input
                type="text"
                id="profile-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div>
              <label htmlFor="profile-address">Address:</label>
              <input
                type="text"
                id="profile-address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              />
            </div>
            <button type="submit" id="save-profile-btn">Save Profile</button>
          </form>
          <p id="profile-status">{status}</p>
        </div>
      )}
    </div>
  );
}
