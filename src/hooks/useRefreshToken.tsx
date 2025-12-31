import useAuth from "./useAuth";
import axios from "@/api/services";

export default function useRefreshToken() {
  const { setAuth, auth } = useAuth();

  const refresh = async () => {
    const response = await axios.get("/refresh", {
      withCredentials: true,
    });
    const data = response.data;
    console.log("auth in refresh", data);
    setAuth((prev: any) => {
      return {
        ...prev,
        roles: data.roles,
        asseccToken: data.accessToken,
      };
    });
    return data.accessToken;
  };
  return refresh;
}
