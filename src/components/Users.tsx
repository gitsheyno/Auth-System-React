import { useState, useEffect } from "react";
import useAxiosPrivate from "@/hooks/usePrivate";
import { useLocation, useNavigate } from "react-router-dom";

export default function Users() {
  const [users, setUsers] = useState<[]>([]);
  const axiosPrivate = useAxiosPrivate();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    const getUsers = async () => {
      try {
        const response = await axiosPrivate.get("/employees", {
          signal: controller.signal,
        });

        if (isMounted) {
          setUsers(await response.data);
        }
      } catch (err) {
        console.error(err);
        navigate("/login", { state: { from: location }, replace: true });
      }
    };

    getUsers();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, []);
  return (
    <article>
      <h2>Users List</h2>
      {users.length ? (
        <ul>
          {users.map((user, i) => (
            <li key={i}>{user?.firstname}</li>
          ))}
        </ul>
      ) : (
        <p>no users to display</p>
      )}
    </article>
  );
}
