import { useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "./ui/card";

export default function Unauthorised() {
  const navigate = useNavigate();

  const goBack = () => {
    navigate(-1);
  };

  return (
    <div className="flex items-center justify-center">
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Unauthorized</CardTitle>
          <CardDescription>
            You don’t have permission to view this page with your current role.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Button onClick={goBack}>Go Back</Button>
        </CardContent>
      </Card>
    </div>
  );
}
