import Link from "next/link";
import { ArrowRight, Layers, Shield, Zap } from "lucide-react";
import { Button } from "@/presentation/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/presentation/components/ui/card";

export default function HomePage() {
  return (
    <div className="space-y-16">
      {/* Hero */}
      <section className="py-16 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Clean Architecture in React
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          A production-ready Next.js template demonstrating how to structure a
          frontend application with clear separation between domain, application,
          infrastructure, and presentation layers.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button asChild size="lg">
            <Link href="/products">
              Browse Products <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <a
              href="https://github.com/jonathansantos-dev/nextjs-clean-architecture-template"
              target="_blank"
              rel="noopener noreferrer"
            >
              View on GitHub
            </a>
          </Button>
        </div>
      </section>

      {/* Architecture overview */}
      <section>
        <h2 className="mb-8 text-center text-2xl font-bold">
          The Four Layers
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "Domain",
              description:
                "Entities, value objects, and repository interfaces. Zero dependencies on frameworks or libraries.",
              icon: Shield,
              path: "src/domain/",
            },
            {
              title: "Application",
              description:
                "Use cases that orchestrate domain logic. Depends only on the domain layer.",
              icon: Layers,
              path: "src/application/",
            },
            {
              title: "Infrastructure",
              description:
                "Concrete implementations: HTTP repository, in-memory mock, dependency container.",
              icon: Zap,
              path: "src/infrastructure/",
            },
            {
              title: "Presentation",
              description:
                "React components, hooks, and Next.js pages. Consumes use cases via the container.",
              icon: ArrowRight,
              path: "src/presentation/",
            },
          ].map((layer) => (
            <Card key={layer.title}>
              <CardHeader>
                <layer.icon className="h-6 w-6 text-primary" />
                <CardTitle className="text-lg">{layer.title}</CardTitle>
                <CardDescription className="font-mono text-xs">
                  {layer.path}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {layer.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
