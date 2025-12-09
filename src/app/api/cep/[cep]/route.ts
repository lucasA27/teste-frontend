import { NextResponse } from 'next/server';

const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:3000';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ cep: string }> }
) {
  const cep = (await params).cep;

  if (!cep) {
    return NextResponse.json({ error: 'CEP is required' }, { status: 400 });
  }

  try {
    const response = await fetch(`${BACKEND_URL}/cep/${cep}`);

    console.log(response);

    if (!response.ok) {
      console.error(
        `Backend API error: ${response.status} ${response.statusText}`
      );
      throw new Error('Failed to fetch data from Backend');
    }

    const data = await response.json();

    if (data.erro || data.error) {
      return NextResponse.json({ error: 'CEP not found' }, { status: 404 });
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching CEP:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
