import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="text-center space-y-8">
        <h1 className="text-6xl font-bold">Portfolio Builder</h1>
        <p className="text-xl text-muted-foreground max-w-2xl">
          Create beautiful, professional portfolios with our theme plugin system.
          Each theme is completely independent with its own design, animations, and structure.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/auth/login">
            <Button size="lg">Get Started</Button>
          </Link>
          <Link href="/marketplace">
            <Button variant="outline" size="lg">Browse Themes</Button>
          </Link>
        </div>
      </div>
      
      <div className="mt-24 grid md:grid-cols-3 gap-8 max-w-4xl">
        <div className="text-center p-6 border rounded-lg">
          <h3 className="font-semibold mb-2">Plugin Themes</h3>
          <p className="text-sm text-muted-foreground">
            Each theme is a completely independent plugin with its own UI, animations, and data structure.
          </p>
        </div>
        <div className="text-center p-6 border rounded-lg">
          <h3 className="font-semibold mb-2">Live Preview</h3>
          <p className="text-sm text-muted-foreground">
            See your changes in real-time as you edit your portfolio content.
          </p>
        </div>
        <div className="text-center p-6 border rounded-lg">
          <h3 className="font-semibold mb-2">Custom Domains</h3>
          <p className="text-sm text-muted-foreground">
            Publish your portfolio with a custom subdomain or connect your own domain.
          </p>
        </div>
      </div>
    </main>
  );
}
