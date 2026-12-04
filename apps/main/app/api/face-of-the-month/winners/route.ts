import { NextResponse } from "next/server";
import { publicFetch } from "@/lib/ros-server";
import { toPublicWinnerPage, type ApiWinnerEvent } from "@/lib/face-of-the-month-winners";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const searchParams = new URL(request.url).searchParams;
  const pageNo = Number(searchParams.get("pageNo"));
  const pageSize = Number(searchParams.get("pageSize"));

  if (!Number.isInteger(pageNo) || pageNo < 0 || !Number.isInteger(pageSize) || pageSize < 1 || pageSize > 24) {
    return NextResponse.json({ error: "pageNo must be non-negative and pageSize must be between 1 and 24." }, { status: 400 });
  }

  try {
    const response = await publicFetch(`/face-of-the-months/winners?pageNo=${pageNo}&pageSize=${pageSize}`);
    if (!response.ok) {
      return NextResponse.json({ error: "Unable to load past winners." }, { status: response.status });
    }

    const page: {
      totalPages?: number;
      size?: number;
      totalElements?: number;
      hasNext?: boolean;
      hasPrevious?: boolean;
      content?: ApiWinnerEvent[];
    } = await response.json();

    return NextResponse.json(toPublicWinnerPage(page));
  } catch {
    return NextResponse.json({ error: "Unable to load past winners." }, { status: 502 });
  }
}
