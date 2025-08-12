// "use client";

// import * as React from "react";
// import { useTheme } from "next-themes";
// import { Moon, Sun } from "lucide-react";
// import { Button } from "@/components/ui/button";

// export function ThemeToggle() {
//   const { theme, setTheme } = useTheme();
//   const [mounted, setMounted] = React.useState(false);
//   React.useEffect(() => {
//     setMounted(true);
//   }, []);
//   if (!mounted) {
//     return null;
//   }
//   const isDark = theme === "dark";

//   const handleToggle = () => {
//     setTheme(isDark ? "light" : "dark");
//   };

//   return (
//     <Button variant={"outline"} size="icon" onClick={handleToggle}>
//       {isDark ? (
//         <Sun className="h-[1.2rem] w-[1.2rem] text-white" />
//       ) : (
//         <Moon className="h-[1.2rem] w-[1.2rem] text-white" />
//       )}
//       <span className="sr-only">Toggle theme</span>
//     </Button>
//   );
// }

"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Moon, Sun } from "lucide-react";

export const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const isDark = theme === "dark";

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="transition-colors border dark:text-white"
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
    >
      {isDark ? <Sun size={20} /> : <Moon size={20} />}
    </Button>
  );
};
