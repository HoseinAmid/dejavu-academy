import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LeadForm from "@/components/LeadForm";


export const instant = false;


interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function RegisterPage({ searchParams }: PageProps) {
  const resolvedParams = await searchParams;
  const rawCourse = resolvedParams.course;
  const initialCourse = typeof rawCourse === "string" ? rawCourse : "ielts";

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between">
      <Navbar />
      <main className="py-12">
        {/* key forces React to re-mount and re-initialize state when the param changes */}
        <LeadForm key={initialCourse} initialCourse={initialCourse} />
      </main>
      <Footer />
    </div>
  );
}