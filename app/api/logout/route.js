import { NextResponse } from "next/server";

export async function POST() {
  const response = NextResponse.json({ success: true });
  
  // Hancurkan cookie
  response.cookies.set({
    name: 'user_session',
    value: '',
    path: '/',
    maxAge: 0
  });

  return response;
}