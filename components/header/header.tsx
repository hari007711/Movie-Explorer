

"use client";

import { Play, Search, Sun, UserRound } from "lucide-react";
import React, { useRef, useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ThemeToggle } from "../ThemeToggle";
import { Input } from "../ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { supabase } from "../supabase/supabase-client";
import { toast } from "sonner";
import { useDebounce } from ".././useDebounce";

const Header = ({ path = "" }) => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialSearch = searchParams.get("search") || "";
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (debouncedSearchTerm !== initialSearch) {
      if (debouncedSearchTerm) {
        router.push(`/dashboard?search=${debouncedSearchTerm}`);
      } else {
        router.push("/dashboard");
      }
    }
  }, [debouncedSearchTerm, router, initialSearch]);

  const navLinks = [
    { name: "Home", href: "/dashboard" },
    { name: "Trending", href: "/dashboard?type=trending" },
    { name: "New & Popular", href: "/dashboard?type=popular" },
  ];

  const isActive = useCallback(
    (href: string) => {
      const linkPath = href.split("?")[0];
      const linkQuery = href.split("?")[1] || "";
      return pathname === linkPath && searchParams.toString() === linkQuery;
    },
    [pathname, searchParams]
  );

  const handleSignOut = useCallback(async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error("Error signing out:", error.message);
    } else {
      toast.success("Signed Out Successfully");
      router.push("/");
    }
  }, [router]);

  const handleSearchChange = useCallback((e: any) => {
    setSearchTerm(e.target.value);
  }, []); 

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#2b1b14]  p-4 shadow-md border-b border-[#444] ">
      <nav>
        <div className="flex h-7vh items-center justify-between gap-2 px-4">
          <div className="flex justify-between">
            <div className="flex items-center">
              <Play
                size={35}
                color="#e46e32"
                strokeWidth={5}
                absoluteStrokeWidth
                className="flex items-center justify-center gap-2 mr-2"
              />
              <h1 className="text-2xl font-semibold text-white mr-5">
                Streamr
              </h1>
            </div>
            <div className="flex items-center text-black">
              {navLinks.map((link) => (
                <div
                  key={link.name}
                  className={`text-[#e1dfd6] mr-5 ${
                    isActive(link.href) ? "border-b-2 border-orange-500 " : ""
                  }`}
                >
                  <Link href={link.href}>{link.name}</Link>
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-between w-100 gap-5 items-center">
          
            <div className="relative flex-1">
              <Input
                placeholder="Search"
                className="placeholder-lg text-[#808080] h-10.5 w-full pl-10"
                value={searchTerm}
                onChange={(e) => handleSearchChange(e)} 
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#808080]" />
            </div>
            <Popover open={isOpen} onOpenChange={setIsOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="ghost"
                  className="h-10.5 text-black font-medium px-4 py-2 border rounded-md hover:bg-black hover:text-white transition-colors duration-200 dark:text-white dark:border-white/40"
                  onClick={() => setIsOpen(!isOpen)}
                >
                  <UserRound />
                  Profile
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80 bg-black text-foreground border border-border rounded-xl shadow-xl p-5">
                <div className="space-y-4">
                  <div className="space-y-1">
                    <h4 className="text-lg font-semibold text-white">
                      Your Profile
                    </h4>
                    <p className="text-sm text-muted-foreground text-white">
                      Manage your account settings
                    </p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <Label className="text-muted-foreground text-white">
                        User Name
                      </Label>
                      <span className="font-medium text-white">Hari Kumar</span>
                    </div>
                  </div>
                  <div className="p-2 border-t border-border bg-red-500 rounded-xl hover:bg-red-700">
                    <Button
                      className="w-full flex items-center justify-center hover:bg-destructive/90 text-white text-lg cursor-pointer"
                      onClick={handleSignOut}
                    >
                      Sign Out
                    </Button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
