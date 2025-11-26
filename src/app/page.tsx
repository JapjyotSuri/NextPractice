"use client"

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Home() {
    const router = useRouter();
    function handleNavigation(){
        router.push("/products/4")
        // router.replace("/products/4")
    }
  return (
    <div className="flex-1 bg-yellow-500 gap-2 justify-center items-center ">
      <h1>Hello</h1>
      <h1><Link href="/blog">Blog</Link></h1>
      <h1><Link href="/products">PRODUCTS</Link></h1>
      <h1><Link href="/articles/article123?lang=fr">English Language</Link></h1>
      <button onClick={handleNavigation}>Navigate programaticaaly</button>
    </div>
  );
}
