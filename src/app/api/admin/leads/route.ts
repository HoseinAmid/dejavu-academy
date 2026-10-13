import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET: Fetch all leads
export async function GET() {
  try {
    const leads = await prisma.lead.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(leads);
  } catch {
    return NextResponse.json(
      { error: "خطا در دریافت لیست درخواست‌ها" },
      { status: 500 }
    );
  }
}

// PATCH: Update status or notes for a lead
export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const { id, status, notes } = body;

    if (!id) {
      return NextResponse.json(
        { error: "شناسه درخواست الزامی است" },
        { status: 400 }
      );
    }

    const updatedLead = await prisma.lead.update({
      where: { id },
      data: {
        ...(status && { status }),
        ...(notes !== undefined && { notes }),
      },
    });

    return NextResponse.json({ success: true, lead: updatedLead });
  } catch {
    return NextResponse.json(
      { error: "خطا در به‌روزرسانی درخواست" },
      { status: 500 }
    );
  }
}

// DELETE: Remove lead by ID (accepts ?id=... query param)
export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { error: "شناسه جهت حذف الزامی است" },
        { status: 400 }
      );
    }

    await prisma.lead.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "خطا در حذف درخواست" },
      { status: 500 }
    );
  }
}