import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "./ui/card";

export default function Lounge() {
  return (
    <Card className="max-w-xl">
      <CardHeader>
        <CardTitle>Lounge</CardTitle>
        <CardDescription>
          Shared area for Editor and Admin roles.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-3">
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
