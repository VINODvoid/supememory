import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Brain, Link2, Sparkles, Search, BarChart3, Zap } from "lucide-react";

export default async function LandingPage() {
  const { userId } = await auth();

  // Redirect authenticated users to dashboard
  if (userId) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/20">
      {/* Navigation */}
      <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <Brain className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">Supememory</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/sign-in">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link href="/sign-up">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container px-4 py-24 md:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            Your Personal Knowledge Graph
          </div>
          <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Never Lose Track of{" "}
            <span className="text-primary">What Matters</span>
          </h1>
          <p className="mb-8 text-lg text-muted-foreground sm:text-xl">
            Save content from anywhere. Let AI organize it. Visualize connections.
            Transform scattered bookmarks into an intelligent knowledge graph.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link href="/sign-up">
              <Button size="lg" className="w-full sm:w-auto">
                Start for Free
              </Button>
            </Link>
            <Link href="/sign-in">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                Sign In
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight">
              Everything You Save, Connected
            </h2>
            <p className="text-lg text-muted-foreground">
              Powerful features to help you build your second brain
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <Zap className="mb-2 h-8 w-8 text-primary" />
                <CardTitle>Universal Capture</CardTitle>
                <CardDescription>
                  Save from Twitter, YouTube, Reddit, articles, or upload files.
                  One place for everything.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Sparkles className="mb-2 h-8 w-8 text-primary" />
                <CardTitle>AI Organization</CardTitle>
                <CardDescription>
                  Automatic tagging, summaries, and topic detection. No manual
                  sorting required.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Link2 className="mb-2 h-8 w-8 text-primary" />
                <CardTitle>Knowledge Graph</CardTitle>
                <CardDescription>
                  Visualize how your content connects. Discover relationships
                  you never knew existed.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Search className="mb-2 h-8 w-8 text-primary" />
                <CardTitle>Semantic Search</CardTitle>
                <CardDescription>
                  Find content by meaning, not just keywords. AI-powered
                  similarity search.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <BarChart3 className="mb-2 h-8 w-8 text-primary" />
                <CardTitle>Analytics</CardTitle>
                <CardDescription>
                  Understand your content patterns. See what platforms and
                  topics you engage with most.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Brain className="mb-2 h-8 w-8 text-primary" />
                <CardTitle>Smart Collections</CardTitle>
                <CardDescription>
                  Organize content into folders. Create your personal library
                  of knowledge.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container px-4 py-16">
        <div className="mx-auto max-w-3xl rounded-2xl bg-primary/5 p-8 text-center md:p-12">
          <h2 className="mb-4 text-3xl font-bold tracking-tight">
            Ready to Build Your Knowledge Graph?
          </h2>
          <p className="mb-8 text-lg text-muted-foreground">
            Join others who are taking control of their digital knowledge
          </p>
          <Link href="/sign-up">
            <Button size="lg">Get Started Free</Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container px-4 text-center text-sm text-muted-foreground">
          <p>© 2026 Supememory. Built with Next.js, Convex, and Clerk.</p>
        </div>
      </footer>
    </div>
  );
}
