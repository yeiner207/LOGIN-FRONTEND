import { useEffect, useState } from "react";
import Login from "./components/login";
import Register from "./components/register";

const API_URL = import.meta.env.VITE_API_BASE_URL;

export const App = () => {
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState("login");
  const [data, setData] = useState(null);

  const testApi = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setData(data);
      setLoading(false);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    setTimeout(() => {
      testApi();
    }, 1500);
  }, []);

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">

        
          <>
            {view === "login" ? (
              <Login goRegister={() => setView("register")} />
            ) : (
              <Register goLogin={() => setView("login")} />
            )}
          </>
        

      </div>
    </div>
  );
};
