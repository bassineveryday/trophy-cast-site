import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { requireClubOfficer, corsHeaders } from '@/lib/apiAuth';

export const dynamic = 'force-dynamic';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL ?? 'https://placeholder.supabase.co',
  process.env.SUPABASE_SERVICE_ROLE_KEY ?? 'placeholder'
);

export async function OPTIONS(request: Request) {
  const origin = request.headers.get('origin');
  return new NextResponse(null, { status: 204, headers: corsHeaders(origin) });
}

// ── POST: Survey reader — SWITCHED OFF 2026-12-24 (Tai) ─────────────────────
// It sent members' free-text answers to OpenAI, which the privacy page does not list.
// Now it never reads an answer. The officer check stays first so strangers still get 401.
export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const origin = request.headers.get('origin');
  const cors = corsHeaders(origin);

  try {
    const { id: surveyId } = await params;
    // The app sends no body here, only an officer's bearer token.
    const body = await request.json().catch(() => null);
    const password = body?.password;

    // Resolve the survey's club BEFORE authorizing, then gate on it.
    const surveyClub = await supabase
      .from('surveys')
      .select('club_id')
      .eq('id', surveyId)
      .maybeSingle();

    if (!await requireClubOfficer(request, { password }, surveyClub.data?.club_id)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401, headers: cors });
    }

    return NextResponse.json(
      { error: 'The survey reader is switched off.' },
      { status: 410, headers: cors }
    );
  } catch (error) {
    console.error('[survey-analyze] error:', error);
    return NextResponse.json({ error: 'Analysis failed. Try again.' }, { status: 500, headers: cors });
  }
}
