import { PageTransition } from "@/components/ds";

// Page Transition: template remonta a cada navegação dentro de /design-system.
export default function Template({ children }: { children: React.ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
