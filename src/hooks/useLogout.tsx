import axios from "@/api/services";
import useAuth from "./useAuth";

export default function useLogout() {
  const { setAuth } = useAuth();

  const logout = async () => {
    setAuth({});
    try {
      const rss = await axios("/logout", { withCredentials: true });
      console.log("logout response", rss);
    } catch (err) {
      console.log(err);
    }
  };
  return logout;
}
