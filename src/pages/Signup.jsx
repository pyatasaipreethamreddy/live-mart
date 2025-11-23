import { useState, useEffect } from "react";
import { auth, db } from "../firebase/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();

  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  useEffect(() => {
    const storedRole = localStorage.getItem("selectedRole");
    if (!storedRole) {
      alert("Please choose a role first");
      navigate("/");
    } else {
      setRole(storedRole);
    }
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const registerUser = async () => {
  if (loading) return; // Prevent double click
  setLoading(true);

  try {
    // 1️⃣ Basic validation
    if (!form.name || !form.email || !form.password) {
      alert("Please fill all fields!");
      return;
    }
    if (!role) {
      alert("Role not selected. Go back and select a role.");
      return;
    }

    console.log("Registering user...", form, role);

    // 2️⃣ Create user with Firebase Auth
    const userCred = await createUserWithEmailAndPassword(
      auth,
      form.email,
      form.password
    );
    console.log("User created:", userCred.user.uid);

    // 3️⃣ Save user info in Firestore
    await setDoc(doc(db, "users", userCred.user.uid), {
      name: form.name,
      email: form.email,
      role: role,
      createdAt: new Date()
    });
    console.log("User document written to Firestore");

    // 4️⃣ Success
    alert("Signup successful!");
    navigate("/login");
  } catch (err) {
    console.error("Signup error:", err);
    alert(err.message || "Something went wrong during signup!");
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="h-screen flex items-center justify-center bg-gray-800 text-white">
      <div className="bg-gray-900 p-8 rounded-lg w-80">
        <h1 className="text-2xl font-bold mb-5">Signup as {role || ""}</h1>

        <input
          type="text"
          name="name"
          placeholder="Name"
          onChange={handleChange}
          className="w-full mb-3 p-2 rounded text-black"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="w-full mb-3 p-2 rounded text-black"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          className="w-full mb-3 p-2 rounded text-black"
        />

        <button
          onClick={registerUser}
          disabled={loading}
          className={`w-full py-2 rounded mt-2 ${
            loading ? "bg-gray-600" : "bg-blue-600"
          }`}
        >
          {loading ? "Creating..." : "Create Account"}
        </button>
      </div>
    </div>
  );
}
