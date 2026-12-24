"use client";

import { ThemeProvider } from "next-themes";
import { MotionConfig } from "framer-motion";
import { GlobalSnowCanvas } from "./GlobalSnowCanvas";
import { SparkCursor } from "./SparkCursor";
import { StarCursor } from "./StarCursor";
import { AnimatedFavicon } from "./AnimatedFavicon";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem={true} disableTransitionOnChange={false}>
      <MotionConfig reducedMotion="user">
        <AnimatedFavicon />
        {children}
        <GlobalSnowCanvas />
        <SparkCursor />
        <StarCursor />
      </MotionConfig>
    </ThemeProvider>
  );
}
