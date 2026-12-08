import { redirect } from "next/navigation";
// Apenas no projeto standalone: a raiz leva ao showcase.
export default function Home() {
  redirect("/design-system");
}
