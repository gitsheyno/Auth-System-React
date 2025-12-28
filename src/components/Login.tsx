import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { P } from "node_modules/tailwindcss/dist/resolve-config-QUZ9b-Gn.d.mts";
import { useRef, useState, useEffect, type FormEvent } from "react";

export default function LoginForm() {
  const userRef = useRef<HTMLInputElement>(null);
  const errpRef = useRef<HTMLParagraphElement>(null);

  const [user, setUser] = useState("");
  const [pwd, setPwd] = useState("");
  const [errMsg, setErrMsg] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    userRef.current?.focus();
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setPwd("");
    setUser("");
    setSuccess(true);
  };

  return (
    <>
      {success ? (
        <section>You logged in!</section>
      ) : (
        <section className="flex min-h-screen items-center justify-center bg-background">
          <Card className="w-full max-w-sm">
            <p ref={errpRef} aria-live="assertive">
              {errMsg}
            </p>
            <CardHeader>
              <CardTitle>Login</CardTitle>
              <CardDescription>
                Enter your email and password to continue
              </CardDescription>
            </CardHeader>

            <form onSubmit={handleSubmit}>
              <CardContent className="space-y-4">
                <div className="space-y-1">
                  <Label htmlFor="email">Username</Label>
                  <Input
                    id="email"
                    type="email"
                    ref={userRef}
                    autoComplete="off"
                    onChange={(e) => setUser(e.target.value)}
                    value={user}
                    required
                  />
                </div>

                <div className="space-y-1">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    onChange={(e) => setPwd(e.target.value)}
                    value={pwd}
                    required
                  />
                </div>

                <Button className="w-full" type="submit">
                  Login
                </Button>
              </CardContent>
            </form>
          </Card>
        </section>
      )}
    </>
  );
}
