import { NextRequest, NextResponse } from 'next/server';
import { getNutritionPlan } from '@/lib/gemini';

export async function POST(req: NextRequest) {
  try {
    const { goal, healthData } = await req.json();
    const result = await getNutritionPlan(healthData || {}, goal || 'general health improvement');
    return NextResponse.json(result);
  } catch (error) {
    console.error('Nutrition error:', error);
    return NextResponse.json({ error: 'Nutrition plan generation failed' }, { status: 500 });
  }
}
