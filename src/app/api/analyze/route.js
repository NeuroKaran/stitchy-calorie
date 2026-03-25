import { NextResponse } from 'next/server';
import { analyzeFood } from '@/lib/gemini';

/**
 * POST /api/analyze
 * Secure backend proxy for Gemini AI food analysis
 * 
 * Accepts multipart/form-data with:
 * - image: Base64 encoded image (string)
 * - audio: Audio blob (File) — will be transcribed or processed
 * - transcript: Text transcript of voice input (string)
 */
export async function POST(request) {
    try {
        const contentType = request.headers.get('content-type') || '';

        let imageBase64 = null;
        let audioTranscript = '';

        if (contentType.includes('multipart/form-data')) {
            const formData = await request.formData();
            imageBase64 = formData.get('image');
            audioTranscript = formData.get('transcript') || '';

            // If audio blob is provided but no transcript, note it
            const audioFile = formData.get('audio');
            if (audioFile && !audioTranscript) {
                audioTranscript = '[Audio was provided but no transcript available — analyze based on image only]';
            }
        } else {
            // JSON body
            const body = await request.json();
            imageBase64 = body.image;
            audioTranscript = body.transcript || '';
        }

        // Validate input
        if (!imageBase64 && !audioTranscript) {
            return NextResponse.json(
                { error: 'At least one of image or transcript must be provided' },
                { status: 400 }
            );
        }

        // Call Gemini
        const result = await analyzeFood(imageBase64, audioTranscript);

        return NextResponse.json(result);
    } catch (error) {
        console.error('Analyze API error:', error);
        return NextResponse.json(
            { error: error.message || 'Internal server error' },
            { status: 500 }
        );
    }
}
