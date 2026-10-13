import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET: Fetch a single post by ID (for edit page)
export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const post = await prisma.post.findUnique({
      where: { id },
    });

    if (!post) {
      return NextResponse.json({ error: "مقاله یافت نشد" }, { status: 404 });
    }

    return NextResponse.json({ success: true, post });
  } catch (error) {
    return NextResponse.json(
      { error: "خطا در دریافت اطلاعات مقاله" },
      { status: 500 }
    );
  }
}

// PUT: Update an existing post
export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json();
    const {
      title,
      slug,
      excerpt,
      content,
      coverImage,
      author,
      readingTime,
      published,
    } = body;

    const cleanSlug = slug.trim().toLowerCase().replace(/\s+/g, "-");

    const existing = await prisma.post.findFirst({
      where: {
        slug: cleanSlug,
        NOT: { id },
      },
    });

    if (existing) {
      return NextResponse.json(
        { error: "این پیوند یکتا قبلاً برای مقاله دیگری استفاده شده است." },
        { status: 400 }
      );
    }

    const updated = await prisma.post.update({
      where: { id },
      data: {
        title: title.trim(),
        slug: cleanSlug,
        excerpt: excerpt?.trim() || title.trim(),
        content: content.trim(),
        coverImage: coverImage?.trim() || "",
        author: author?.trim() || "تیم آموزشی دژاوو",
        readingTime: readingTime ? Number(readingTime) : 5,
        published: Boolean(published),
      },
    });

    return NextResponse.json({ success: true, post: updated });
  } catch (error) {
    return NextResponse.json(
      { error: "خطا در به‌روزرسانی مقاله" },
      { status: 500 }
    );
  }
}

// DELETE: Delete a post
export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await prisma.post.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "خطا در حذف مقاله" }, { status: 500 });
  }
}