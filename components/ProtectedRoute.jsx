
import { useRouter } from "next/navigation";
import { useEffect } from "react";

function ProtectedRoute({ children }) {
  const router = useRouter();

  useEffect(() => {
    const loggedInUser = localStorage.getItem("loggedInUser");

    if (!loggedInUser) {
      router.push("/login"); // Correct usage of router.push
    }
  }, [router]);

  return children;
}

export default ProtectedRoute;