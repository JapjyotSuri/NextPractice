"use client"
import { useState } from "react";

//in the above if I make this layout file the value in the search input remains consisitent when navigating to the same page with different params but with template the values get reset back and shared components are also remounted again
export default function ArticlesLayout({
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
