import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET: Fetch ALL posts for the dashboard table
export async function GET() {
  try {
    const posts = await prisma.post.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ success: true, posts });
  } catch (error: any) {
    console.error("Error fetching posts list:", error);
    return NextResponse.json(
      { error: "خطا در دریافت لیست مقالات" },
      { status: 500 }
    );
  }
}

// POST: Create a new post
export async function POST(req: Request) {
  try {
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

    if (!title || !slug || !content) {
      return NextResponse.json(
        { error: "عنوان، پیوند یکتا (Slug) و متن مقاله الزامی هستند." },
        { status: 400 }
      );
    }

    const cleanSlug = slug.trim().toLowerCase().replace(/\s+/g, "-");

    const existing = await prisma.post.findUnique({
      where: { slug: cleanSlug },
    });

    if (existing) {
      return NextResponse.json(
        { error: "این پیوند یکتا (Slug) قبلاً استفاده شده است." },
        { status: 400 }
      );
    }

    const post = await prisma.post.create({
      data: {
        title: title.trim(),
        slug: cleanSlug,
        excerpt: excerpt?.trim() || title.trim(),
        content: content.trim(),
        coverImage: coverImage?.trim() || "",
        author: author?.trim() || "تیم آموزشی دژاوو",
        readingTime: readingTime ? Number(readingTime) : 5,
        published: published ?? true,
      },
    });

    return NextResponse.json({ success: true, post }, { status: 201 });
  } catch (error) {
    console.error("Create post error:", error);
    return NextResponse.json(
      { error: "خطا در ثبت مقاله" },
      { status: 500 }
    );
  }
}