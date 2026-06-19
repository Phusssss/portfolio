"use client";

import Link from "next/link";
import { usePortfolios } from "@/hooks/usePortfolios";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDate } from "@/lib/helpers";

export default function DashboardPage() {
  const { portfolios, loading, error } = usePortfolios();

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">My Portfolios</h1>
          <p className="text-muted-foreground">
            Manage and create your portfolios
          </p>
        </div>
        <Link href="/marketplace">
          <Button>Create New Portfolio</Button>
        </Link>
      </div>

      {loading && (
        <div className="text-center py-12">
          <p>Loading portfolios...</p>
        </div>
      )}

      {error && (
        <div className="text-center py-12">
          <p className="text-destructive">{error}</p>
        </div>
      )}

      {!loading && !error && portfolios.length === 0 && (
        <div className="text-center py-12">
          <h2 className="text-xl font-semibold mb-2">No portfolios yet</h2>
          <p className="text-muted-foreground mb-4">
            Create your first portfolio by choosing a theme from the marketplace
          </p>
          <Link href="/marketplace">
            <Button>Browse Themes</Button>
          </Link>
        </div>
      )}

      {!loading && !error && portfolios.length > 0 && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {portfolios.map((portfolio) => (
            <Card key={portfolio.id}>
              <CardHeader>
                <CardTitle>{portfolio.title}</CardTitle>
                <CardDescription>
                  Theme: {portfolio.themeId}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">
                    {formatDate(portfolio.updatedAt)}
                  </p>
                  <div className="flex gap-2">
                    <Link href={`/portfolio/${portfolio.id}/edit`}>
                      <Button variant="outline" size="sm">
                        Edit
                      </Button>
                    </Link>
                    <Link href={`/${portfolio.slug}`} target="_blank">
                      <Button variant="ghost" size="sm">
                        View
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
