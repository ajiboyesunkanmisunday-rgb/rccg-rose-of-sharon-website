import { NextResponse } from "next/server";
import { publicFetch } from "@/lib/ros-server";
import { toPublicWinnerEvent, type ApiWinnerEvent } from "@/lib/face-of-the-month-winners";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  try {
    const response = await publicFetch(`/face-of-the-months/${encodeURIComponent(id)}/winners`);
    if (!response.ok) {
      return NextResponse.json({ error: "Unable to load winners." }, { status: response.status });
    }

    const event: ApiWinnerEvent = await response.json();
    return NextResponse.json(toPublicWinnerEvent(event));
  } catch {
    return NextResponse.json({ error: "Unable to load winners." }, { status: 502 });
  }
}
