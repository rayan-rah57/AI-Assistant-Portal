"use client";

import dynamic from "next/dynamic";

// Loaded dynamically inside this Client Component — perfectly valid
const NeuralCanvas   = dynamic(() => import("@/components/background/NeuralCanvas"),   { ssr: false });
const AuroraGradient = dynamic(() => import("@/components/background/AuroraGradient"), { ssr: false });
const GridOverlay    = dynamic(() => import("@/components/background/GridOverlay"),     { ssr: false });
const MouseGlow      = dynamic(() => import("@/components/background/MouseGlow"),      { ssr: false });
const CustomCursor   = dynamic(() => import("@/components/animations/CustomCursor"),   { ssr: false });

/**
 * ClientProviders
 * Wraps all client-only background and cursor components.
 * This is a "use client" boundary so next/dynamic with ssr:false works correctly.
 */
export default function ClientProviders() {
  return (
    <>
      <NeuralCanvas />
      <AuroraGradient />
      <GridOverlay />
      <MouseGlow />
      <CustomCursor />
    </>
  );
}
