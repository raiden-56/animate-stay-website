import Nav from "@/components/layout/Nav";
import Preloader from "@/components/layout/Preloader";

/** Emberwood chrome. Kept out of the root layout so other routes stay clean. */
export default function EmberwoodLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Preloader />
      <Nav />
      {children}
    </>
  );
}
