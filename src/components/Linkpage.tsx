import { Link } from "react-router-dom";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "./ui/card";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";

const LinkPage = () => {
  return (
    <Card className="max-w-xl">
      <CardHeader>
        <CardTitle>Links</CardTitle>
        <CardDescription>
          Quick navigation for public and private routes.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-5">
        <div className="space-y-3">
          <div className="text-sm font-semibold text-muted-foreground">
            Public
          </div>
          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" asChild>
              <Link to="/login">Login</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/register">Register</Link>
            </Button>
          </div>
        </div>

        <Separator />

        <div className="space-y-3">
          <div className="text-sm font-semibold text-muted-foreground">
            Private
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link to="/">Home</Link>
            </Button>
            <Button variant="secondary" asChild>
              <Link to="/editor">Editors Page</Link>
            </Button>
            <Button variant="secondary" asChild>
              <Link to="/admin">Admin Page</Link>
            </Button>
            <Button variant="secondary" asChild>
              <Link to="/lounge">Lounge</Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default LinkPage;
