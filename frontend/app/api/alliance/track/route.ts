import { NextResponse } from 'next/server';
import { recordAllianceEvent } from '@/lib/allianceStore';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const code = String(body.code || '');
    const event = body.event === 'click' ? 'click' : 'view';
    const stats = await recordAllianceEvent(code, event);
    if (!stats) {
      return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, ...stats });
  } catch {
    return NextResponse.json({ success: false }, { status: 400 });
  }
}
