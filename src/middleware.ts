import { NextRequest, NextResponse } from "next/server";
const isLoggedIn = false; // Change this value to simulate logged-in/logged-out state


export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  console.log("Middleware executed for path:", path);

  const publicPaths = ['/login', '/hello'];

  // Skip redirect if accessing a public route
  if (!isLoggedIn && !publicPaths.includes(path)) {
    console.log('User not logged in. Redirecting to /login');
    return NextResponse.redirect(new URL('/login', request.url));
  }

  return NextResponse.next();
}

// export const config = {
//     matcher: ['/profile/:path*','/comments/:path*']//here by adding this we can make the middleware run for the paths added here
// }