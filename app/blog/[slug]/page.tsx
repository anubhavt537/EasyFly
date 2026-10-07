import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BLOG_POSTS, FEATURED_POST } from "@/lib/data/blog";
import { ArrowLeft, Clock, Calendar } from "lucide-react";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

const ALL_POSTS = [FEATURED_POST, ...BLOG_POSTS];

export async function generateStaticParams() {
  return ALL_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = ALL_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found | EasyFly" };

  return {
    title: `${post.title} | EasyFly Logistics`,
    description: post.snippet,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = ALL_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-white">
        {/* Banner */}
        <section className="bg-[#0a1633] text-white py-16 sm:py-20 border-b border-white/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-xs text-orange-400 hover:text-orange-300 font-semibold mb-6 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Articles</span>
            </Link>

            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-orange-500/20 text-orange-300 border border-orange-500/30 mb-4">
              {post.category}
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              {post.title}
            </h1>

            <div className="flex items-center gap-6 mt-6 text-xs text-slate-300 border-t border-white/10 pt-4">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-orange-400" />
                {post.date}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-orange-400" />
                {post.readTime}
              </span>
              <span>Author: EasyFly Global Operations Desk</span>
            </div>
          </div>
        </section>

        {/* Article Body */}
        <article className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-slate lg:prose-lg">
          <p className="lead text-lg sm:text-xl text-slate-700 font-medium leading-relaxed">
            {post.snippet}
          </p>

          <hr className="my-8 border-slate-200" />

          <div className="space-y-6 text-slate-700 leading-relaxed text-base">
            <h2 className="text-2xl font-bold text-slate-900">
              1. Master Dimensional Weight vs. Actual Gross Weight
            </h2>
            <p>
              In global aviation cargo contracts, airlines charge based on
              whichever is greater: physical scale weight or volumetric weight
              (typically calculated at 1:6000 ratio). By standardizing your
              packaging dimensions and utilizing compressed dunnage, shippers
              regularly shave 18% to 26% off high-density consolidation rates.
            </p>

            <h2 className="text-2xl font-bold text-slate-900">
              2. Pre-Clear Customs Prior to Wheels-Up
            </h2>
            <p>
              Waiting until an aircraft touches tarmac to transmit your customs
              manifest introduces average dwell times of 14 hours. EasyFly’s
              direct EDI integration transmits pre-arrival clearance packages to
              customs authorities while your flight is still in mid-air, allowing
              direct tarmac handoffs.
            </p>

            <h2 className="text-2xl font-bold text-slate-900">
              3. Lock in Flexible Multimodal Backups
            </h2>
            <p>
              Peak seasons and weather events can cause spot rates to spike.
              Securing a hybrid air-sea or road-feeder bridge protects cargo
              deadlines without exposing your operations to exorbitant charter
              surcharges.
            </p>
          </div>

          <div className="mt-12 p-6 rounded-2xl bg-orange-50 border border-orange-200">
            <h3 className="font-bold text-orange-950 text-base mb-2">
              Ready to optimize your freight lanes?
            </h3>
            <p className="text-sm text-orange-900 mb-4">
              Get an itemised comparative lane audit from our forwarding team
              within one business hour.
            </p>
            <Link
              href="/#quote-section"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-sm"
            >
              Request Free Lane Audit
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
