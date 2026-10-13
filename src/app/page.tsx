import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Courses from "@/components/Courses";
import Teachers from "@/components/Teachers";
import RecentPosts from "@/components/RecentPosts";
import LeadForm from "@/components/LeadForm";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import { Suspense } from "react";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      
      <Courses />
      <Teachers />

      <Suspense fallback={null}>
        <RecentPosts />
      </Suspense>

      <div className="my-16 sm:my-24">
        <LeadForm />
      </div>
      <FAQ />
      <Footer />
    </main>
  );
}