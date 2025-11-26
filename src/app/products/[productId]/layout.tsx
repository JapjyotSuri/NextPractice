"use client"
import { useState } from "react";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
    const [search,setSearch]= useState('')
  return (
    <>
    <input value={search} onChange={(e) => setSearch(e.target.value)}/>
    {children}

    <h2>Featured products</h2>
    </>
  );
}
