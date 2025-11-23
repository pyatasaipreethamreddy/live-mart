import { useAuthState } from "react-firebase-hooks/auth";
import { auth, db } from "../firebase/firebase";
import { doc, getDoc } from "firebase/firestore";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function RoleRedirect() {
  const [user] = useAuthState(auth);
  const navigate = useNavigate();

  useEffect(() => {
    const checkRole = async () => {
      if (!user) {
        navigate("/login");
        return;
      }

      const ref = doc(db, "users", user.uid);
      const snap = await getDoc(ref);

      if (snap.exists()) {
        const role = snap.data().role;

        if (role === "customer") navigate("/customer");
        if (role === "retailer") navigate("/retailer");
        if (role === "wholesaler") navigate("/wholesaler");
      }
    };

    checkRole();
  }, [user]);

  return (
    <div className="h-screen flex items-center justify-center text-white bg-gray-900">
      <h1 className="text-3xl">Loading dashboard...</h1>
    </div>
  );
}
    