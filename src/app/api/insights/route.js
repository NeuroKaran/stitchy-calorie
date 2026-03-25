import { NextResponse } from 'next/server';
import { analyzeHealthInsights } from '@/lib/gemini';

/**
 * POST /api/insights
 * AI-powered daily health analysis endpoint
 *
 * Accepts JSON body with:
 * - profile: User profile object
 * - mealHistory: Array of meal objects from last 7 days
 */
export async function POST(request) {
    try {
        const body = await request.json();
        const { profile, mealHistory } = body;

        if (!profile) {
            return NextResponse.json(
                { error: 'User profile is required' },
                { status: 400 }
            );
        }

        if (!mealHistory || mealHistory.length === 0) {
            return NextResponse.json(
                { error: 'Meal history is required for analysis' },
                { status: 400 }
            );
        }

        const result = await analyzeHealthInsights(profile, mealHistory);
        return NextResponse.json(result);
    } catch (error) {
        console.error('Insights API error:', error);
        return NextResponse.json(
            { error: error.message || 'Internal server error' },
            { status: 500 }
        );
    }
}
