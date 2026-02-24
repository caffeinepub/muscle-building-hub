import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dumbbell, Library, TrendingUp, Apple, ArrowRight, Target, Zap, BarChart3 } from "lucide-react";

export default function HomePage() {
  const features = [
    {
      icon: Dumbbell,
      title: "Workout Programs",
      description: "Structured programs for all fitness levels - beginner to advanced",
      link: "/programs",
      gradient: "from-primary to-accent",
    },
    {
      icon: Library,
      title: "Exercise Library",
      description: "Comprehensive database with form tips and muscle targeting",
      link: "/exercises",
      gradient: "from-secondary to-primary",
    },
    {
      icon: TrendingUp,
      title: "Progress Tracking",
      description: "Log your workouts and watch your strength grow over time",
      link: "/progress",
      gradient: "from-accent to-primary",
    },
    {
      icon: Apple,
      title: "Nutrition Guide",
      description: "Learn about optimal nutrition for muscle building and recovery",
      link: "/nutrition",
      gradient: "from-primary to-secondary",
    },
  ];

  const stats = [
    { icon: Target, label: "Goal-Focused", value: "100%" },
    { icon: Zap, label: "Energy", value: "Max" },
    { icon: BarChart3, label: "Track Progress", value: "Daily" },
  ];

  return (
    <div className="relative">
      {/* Hero Section with diagonal clip */}
      <section className="relative bg-gradient-to-br from-background via-background to-muted overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,oklch(var(--primary)/0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,oklch(var(--accent)/0.1),transparent_50%)]" />
        
        <div className="container relative py-24 md:py-32 lg:py-40">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-slide-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium text-primary mb-4">
              <Zap className="h-4 w-4" />
              <span>Transform Your Physique</span>
            </div>
            
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
              Build Muscle.{" "}
              <span className="text-gradient">Track Progress.</span>{" "}
              Get Strong.
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
              Your complete muscle-building platform with structured programs, exercise guides, progress tracking, and nutrition insights.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link to="/programs">
                <Button size="lg" className="gap-2 shadow-glow hover:shadow-glow-lg transition-all">
                  Browse Programs
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/exercises">
                <Button size="lg" variant="outline" className="gap-2">
                  <Library className="h-4 w-4" />
                  Exercise Library
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 md:gap-8 pt-12 max-w-2xl mx-auto">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center space-y-2">
                  <stat.icon className="h-8 w-8 mx-auto text-primary" />
                  <div className="font-display text-2xl md:text-3xl font-bold">{stat.value}</div>
                  <div className="text-xs md:text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 container">
        <div className="text-center space-y-4 mb-12">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold">
            Everything You Need to Build Muscle
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive tools and resources to support your muscle-building journey
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <Link key={feature.title} to={feature.link}>
              <Card 
                className="group h-full hover:shadow-lg hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 bg-card/50 backdrop-blur"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader>
                  <div className={`inline-flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br ${feature.gradient} mb-4 group-hover:scale-110 transition-transform`}>
                    <feature.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-2xl group-hover:text-primary transition-colors">
                    {feature.title}
                  </CardTitle>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center text-sm font-medium text-primary gap-2 group-hover:gap-3 transition-all">
                    Get Started
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 container">
        <Card className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-accent/10 to-secondary/10 border-primary/20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,oklch(var(--primary)/0.15),transparent_70%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,oklch(var(--accent)/0.15),transparent_70%)]" />
          
          <CardHeader className="text-center space-y-4 py-12 md:py-16 relative">
            <CardTitle className="font-display text-3xl md:text-4xl lg:text-5xl font-bold">
              Ready to Transform Your Body?
            </CardTitle>
            <CardDescription className="text-lg md:text-xl max-w-2xl mx-auto">
              Start tracking your workouts, following structured programs, and building the physique you've always wanted.
            </CardDescription>
            <div className="pt-6">
              <Link to="/progress">
                <Button size="lg" className="gap-2 shadow-glow hover:shadow-glow-lg">
                  <TrendingUp className="h-5 w-5" />
                  Start Tracking Now
                </Button>
              </Link>
            </div>
          </CardHeader>
        </Card>
      </section>
    </div>
  );
}
