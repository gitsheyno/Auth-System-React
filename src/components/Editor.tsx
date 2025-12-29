import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "./ui/card";

export default function Editor() {
  return (
    <Card className="max-w-xl">
      <CardHeader>
        <CardTitle>Editor</CardTitle>
        <CardDescription>Editor-only tools and content.</CardDescription>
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
