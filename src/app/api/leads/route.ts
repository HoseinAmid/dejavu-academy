import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const iranMobileRegex = /^09[0-9]{9}$/;

const leadSchema = z.object({
  fullName: z
    .string()
    .min(2, "نام و نام خانوادگی باید حداقل ۲ حرف باشد")
    .max(80, "نام وارد شده طولانی است"),
  phoneNumber: z
    .string()
    .regex(iranMobileRegex, "شماره موبایل نامعتبر است (مثال: 09123456789)"),
  telegramId: z
    .string()
    .min(2, "لطفاً آیدی تلگرام معتبر وارد نمایید")
    .max(50, "آیدی تلگرام نامعتبر است"),
  course: z
    .string()
    .min(1, "لطفاً دوره مورد نظر خود را انتخاب نمایید"),
  notes: z.string().optional().nullable(),
  discountCode: z.string().optional().nullable(),
});

// GET: Fetch all leads for the admin panel
export async function GET() {
  try {
    const leads = await prisma.lead.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ success: true, leads });
  } catch (error) {
    console.error("Error fetching leads:", error);
    return NextResponse.json(
      { success: false, message: "خطا در دریافت لیست سرنخ‌ها" },
      { status: 500 }
    );
  }
}

// POST: Save new lead from the landing page form
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const validatedData = leadSchema.parse(body);

    const formattedTelegram = validatedData.telegramId.startsWith("@")
      ? validatedData.telegramId
      : `@${validatedData.telegramId}`;

    const newLead = await prisma.lead.create({
      data: {
        fullName: validatedData.fullName.trim(),
        phoneNumber: validatedData.phoneNumber.trim(),
        telegramId: formattedTelegram.trim(),
        course: validatedData.course,
        notes: validatedData.notes?.trim() || null,
        discountCode: validatedData.discountCode?.trim() || null,
      },
    });

    return NextResponse.json({ success: true, lead: newLead }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, message: error.issues[0]?.message || "داده‌های ورودی نامعتبر است" },
        { status: 400 }
      );
    }

    console.error("Lead creation error:", error);
    return NextResponse.json(
      { success: false, message: "خطا در ثبت اطلاعات در پایگاه داده" },
      { status: 500 }
    );
  }
}