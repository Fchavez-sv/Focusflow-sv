import { NextResponse } from 'next/server';

export async function GET() {
  const apiKey = process.env.API_SECRET_KEY;
  
  if (!apiKey) {
    return NextResponse.json({ error: "Missing API Key" }, { status: 500 });
  }

  const quote = {
    text: "La disciplina es el puente entre metas y logros.",
    author: "Jim Rohn"
  };

  return NextResponse.json(quote);
}
