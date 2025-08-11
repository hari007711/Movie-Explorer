"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import Link from "next/link";
import Image from "next/image";
import { Play } from "lucide-react";
import { useState } from "react";
import { supabase } from "@/components/supabase/supabase-client";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

export default function LoginPage() {
  const [renderBtn, setRenderBtn] = useState<boolean>(false);
  const router = useRouter();
  const [signInEmail, setSignInEmail] = useState<string>("");
  const [signInPwd, setSignInPwd] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const SignIn = async () => {
    setIsLoading(true);
    const email = signInEmail;
    const password = signInPwd;
    const { error: signInError, data: signInData } =
      await supabase.auth.signInWithPassword({
        email,
        password,
      });
    setIsLoading(false);
    if (signInError) {
      console.error(signInError.message, "eeeeeeeee");
      toast.error(signInError.message);
      return;
    }
    toast.success("Sign In Successful");
    router.push("/dashboard");
  };

  const SignUp = async () => {
    setIsLoading(true);
    const email = signInEmail;
    const password = signInPwd;
    const { error: signupError, data: signupData } = await supabase.auth.signUp(
      {
        email,
        password,
      }
    );
    setIsLoading(false);

    if (signupError) {
      toast.error(signupError.message);
      console.error(signupError.message, "error in sign up");
      return;
    }
    toast.success("Sign Up Successful");
    setRenderBtn(false);
    setSignInEmail("");
    setSignInPwd("");
  };

  return (
    <div className="min-h-screen bg-[#111215] text-white flex ">
      <div className="hidden lg:block relative w-1/2">
        <Image
          src={"/5.jpg"}
          alt="Movie Explorer Background"
          fill
          style={{ objectFit: "cover" }}
          priority
        />
      </div>
      <div className="w-full lg:w-1/2 items-center ">
        <div className="py-30">
          <div className="flex items-center justify-center gap-2 mb-4 mt-10">
            <div className="flex items-center justify-center gap-2 ">
              <Play
                size={45}
                color="#e46e32"
                strokeWidth={10}
                absoluteStrokeWidth
              />
            </div>
            <h1 className="text-4xl font-bold">Movie Explorer</h1>
          </div>
          <div className="flex items-center justify-center p-4">
            <Card className="w-full max-w-md bg-[#1f1f1f] border-gray-700 shadow-lg rounded-2xl border-2">
              <CardHeader className="space-y-4">
                <CardTitle className=" text-2xl font-semibold">
                  {renderBtn ? "Sign Up" : "Sign In"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid w-full items-center gap-1.5">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Email"
                    value={signInEmail}
                    onChange={(e) => {
                      setSignInEmail(e.target.value);
                    }}
                    className=" border-gray-600 text-white placeholder-gray-400 focus:border-orange-500"
                  />
                </div>
                <div className="grid w-full items-center gap-1.5">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Password"
                    value={signInPwd}
                    onChange={(e) => {
                      setSignInPwd(e.target.value);
                    }}
                    className=" border-gray-600 text-white placeholder-gray-400 focus:border-orange-500"
                  />
                </div>
                {!renderBtn && (
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="remember-me"
                        className="border-gray-500 data-[state=checked]:bg-orange-500 data-[state=checked]:text-white"
                      />
                      <Label htmlFor="remember-me" className="text-gray-400">
                        Remember me
                      </Label>
                    </div>
                    <Link href="#" className="text-orange-500 hover:underline">
                      Forget password?
                    </Link>
                  </div>
                )}
                {!renderBtn ? (
                  <Button
                    className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-2 px-4 rounded-md cursor-pointer"
                    onClick={SignIn}
                    disabled={!signInEmail || !signInPwd}
                  >
                    {isLoading ? (
                      <>
                        {" "}
                        "Loading..."{" "}
                        <Loader2 className="animate-spin h-5 w-5" />
                      </>
                    ) : (
                      "Sign In"
                    )}
                  </Button>
                ) : (
                  <Button
                    variant="outline"
                    className="w-full flex bg-white items-center gap-2 border-gray-700 text-black cursor-pointer hover:bg-orange-600 hover:text-white"
                    onClick={SignUp}
                    disabled={!signInEmail || !signInPwd}
                  >
                    {isLoading ? (
                      <>
                        "Creating Account..."
                        <Loader2 className="animate-spin h-5 w-5" />
                      </>
                    ) : (
                      <span>Sign Up</span>
                    )}
                  </Button>
                )}
                {!renderBtn ? (
                  <div className="relative flex items-center py-1">
                    <div className="flex-grow border-t border-gray-700"></div>
                    <span className="flex-shrink mx-4 text-gray-400 text-sm">
                      Don't have an account?
                    </span>
                    <div className="flex-grow border-t border-gray-700"></div>
                  </div>
                ) : (
                  <div className="relative flex items-center py-1">
                    <div className="flex-grow border-t border-gray-700"></div>
                    <span className="flex-shrink mx-4 text-gray-400 text-sm">
                      Already have an account?
                    </span>
                    <div className="flex-grow border-t border-gray-700"></div>
                  </div>
                )}
                {!renderBtn ? (
                  <Button
                    variant="outline"
                    className="w-full flex bg-white items-center gap-2 border-gray-700 text-black cursor-pointer hover:bg-orange-600 hover:text-white"
                    onClick={() => {
                      setRenderBtn(true);
                      setSignInEmail("");
                      setSignInPwd("");
                    }}
                  >
                    <span>Sign Up</span>
                  </Button>
                ) : (
                  <Button
                    className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-2 px-4 rounded-md cursor-pointer"
                    onClick={() => setRenderBtn(false)}
                  >
                    Sign In
                  </Button>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
