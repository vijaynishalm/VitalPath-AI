import { NextRequest, NextResponse } from 'next/server';
import { validateGoal } from '@/lib/gemini';

export async function POST(req: NextRequest) {
  try {
    const { goal, reportData } = await req.json();
    if (!goal) return NextResponse.json({ error: 'Goal required' }, { status: 400 });
    const result = await validateGoal(goal, reportData || {});
    return NextResponse.json(result);
  } catch (error) {
    console.error('Goal validation error:', error);
    return NextResponse.json({ error: 'Validation failed' }, { status: 500 });
  }
}
