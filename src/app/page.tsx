import Hero from "@/components/Hero";
import Products from "@/components/Products";
import Projects from "@/components/Projects/Projects";

export default function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <Products />
      <div style={{ height: "100vh", backgroundColor: "beige" }}></div>
    </>
  );
}
