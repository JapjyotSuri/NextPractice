"use client"
import { useRouter } from "next/router";
import Error from "next/error";

//this is shown whenever we encounter an error in the page.tsx
//this has to be a useClient function

export default function ErrorBoundary({error,reset} : {
    error: Error,
    reset: () => void//this function will work to reset for use client components only to reset server side components we do the other way shown
}) {
  return (
    <h2>Error in blogs page</h2>
  );
}
