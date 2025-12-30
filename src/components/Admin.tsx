import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "./ui/card";
import Users from "./Users";
export default function Admin() {
  return (
    <Card className="max-w-xl">
      <CardHeader>
        <CardTitle>Admin</CardTitle>
        <CardDescription>Administrative access area.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-3">
        <Users />
        <Button asChild>
          <Link to="/">Go to Home</Link>
        </Button>
        <Button variant="secondary" asChild>
          <Link to="/linkpage">Link Page</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
