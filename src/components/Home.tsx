import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "./ui/card";

export default function Home() {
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
      </CardContent>
    </Card>
  );
}
