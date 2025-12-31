import { Link, useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "./ui/card";

import useLogout from "@/hooks/useLogout";
export default function Home() {
  const logout = useLogout();
  const navigate = useNavigate();
  const signoutHandler = async () => {
    await logout();
    navigate("/login");
  };
  return (
    <Card className="max-w-xl">
      <CardHeader>
        <CardTitle>Home</CardTitle>
        <CardDescription>
          Welcome back. Use the navigation to explore.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-3">
        <Button asChild>
          <Link to="/linkpage">Open Link Page</Link>
        </Button>
        <Button onClick={signoutHandler}>SIGNOUT</Button>
      </CardContent>
    </Card>
  );
}
