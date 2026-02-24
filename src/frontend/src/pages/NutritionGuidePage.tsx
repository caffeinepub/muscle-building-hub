import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Apple, Beef, Flame, Pill } from "lucide-react";

export default function NutritionGuidePage() {
  return (
    <div className="container py-8 md:py-12 max-w-5xl">
      <div className="space-y-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
            <Apple className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-display text-4xl md:text-5xl font-bold">Nutrition Guide</h1>
            <p className="text-muted-foreground">Essential nutrition knowledge for muscle building</p>
          </div>
        </div>
      </div>

      <Tabs defaultValue="macros" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="macros">Macros</TabsTrigger>
          <TabsTrigger value="protein">Protein</TabsTrigger>
          <TabsTrigger value="meals">Meal Planning</TabsTrigger>
          <TabsTrigger value="supplements">Supplements</TabsTrigger>
        </TabsList>

        <TabsContent value="macros" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Flame className="h-5 w-5 text-primary" />
                Understanding Macronutrients
              </CardTitle>
              <CardDescription>The foundation of muscle-building nutrition</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
                  <h3 className="font-display font-semibold text-lg mb-2">Protein</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Essential for muscle repair and growth. Aim for 0.8-1g per pound of body weight.
                  </p>
                  <div className="text-sm">
                    <strong>Best sources:</strong> Chicken, turkey, lean beef, fish, eggs, Greek yogurt, cottage cheese
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-accent/10 border border-accent/20">
                  <h3 className="font-display font-semibold text-lg mb-2">Carbohydrates</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Primary energy source for intense training. Aim for 2-3g per pound of body weight when bulking.
                  </p>
                  <div className="text-sm">
                    <strong>Best sources:</strong> Rice, oats, potatoes, sweet potatoes, whole grain bread, pasta, fruits
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-secondary/10 border border-secondary/20">
                  <h3 className="font-display font-semibold text-lg mb-2">Fats</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Critical for hormone production. Aim for 0.3-0.5g per pound of body weight.
                  </p>
                  <div className="text-sm">
                    <strong>Best sources:</strong> Olive oil, avocados, nuts, seeds, fatty fish, egg yolks
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="protein" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Beef className="h-5 w-5 text-primary" />
                Protein for Muscle Building
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-display font-semibold text-xl mb-4">How Much Protein?</h3>
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-muted">
                    <div className="font-semibold mb-2">Recommended: 0.8-1g per pound of body weight</div>
                    <div className="text-sm text-muted-foreground">
                      For a 180lb person, that is 144-180g protein per day
                    </div>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <p>
                      <strong>Why this amount?</strong> Research shows this range maximizes muscle protein synthesis
                      while being achievable through whole foods.
                    </p>
                    <p>
                      <strong>Timing:</strong> Distribute protein evenly across 4-5 meals, with 25-40g per meal
                      for optimal muscle protein synthesis.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="meals" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Meal Planning Basics</CardTitle>
              <CardDescription>Structure your meals to support muscle growth</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <h3 className="font-display font-semibold text-lg mb-3">Sample Meal Structure</h3>
                  <div className="space-y-3">
                    <div className="p-3 rounded-lg border border-border">
                      <div className="font-semibold">Breakfast</div>
                      <div className="text-sm text-muted-foreground">
                        4 eggs, 2 cups oatmeal, 1 banana, 1 tbsp peanut butter
                      </div>
                    </div>
                    <div className="p-3 rounded-lg border border-border">
                      <div className="font-semibold">Mid-Morning Snack</div>
                      <div className="text-sm text-muted-foreground">
                        Greek yogurt, berries, granola
                      </div>
                    </div>
                    <div className="p-3 rounded-lg border border-border">
                      <div className="font-semibold">Lunch</div>
                      <div className="text-sm text-muted-foreground">
                        8oz chicken breast, 2 cups rice, vegetables, olive oil
                      </div>
                    </div>
                    <div className="p-3 rounded-lg border border-border">
                      <div className="font-semibold">Post-Workout</div>
                      <div className="text-sm text-muted-foreground">
                        Protein shake with banana
                      </div>
                    </div>
                    <div className="p-3 rounded-lg border border-border">
                      <div className="font-semibold">Dinner</div>
                      <div className="text-sm text-muted-foreground">
                        8oz lean beef, sweet potato, broccoli, avocado
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="supplements" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Pill className="h-5 w-5 text-primary" />
                Evidence-Based Supplements
              </CardTitle>
              <CardDescription>What actually works for muscle building</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
                  <h3 className="font-display font-semibold text-lg mb-2">Essential</h3>
                  <div className="space-y-2 text-sm">
                    <div>
                      <strong>Protein Powder:</strong> Convenient way to hit protein targets (whey, casein, or plant-based)
                    </div>
                    <div>
                      <strong>Creatine Monohydrate:</strong> Most researched supplement, proven to increase strength and muscle mass (5g daily)
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-lg border border-accent/20 bg-accent/10">
                  <h3 className="font-display font-semibold text-lg mb-2">Beneficial</h3>
                  <div className="space-y-2 text-sm">
                    <div>
                      <strong>Caffeine:</strong> Pre-workout energy boost (200-400mg)
                    </div>
                    <div>
                      <strong>Vitamin D3:</strong> Important for overall health (2000-4000 IU)
                    </div>
                    <div>
                      <strong>Omega-3 Fish Oil:</strong> Reduces inflammation (2-3g daily)
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/20">
                  <h4 className="font-semibold mb-2 text-destructive">Important Note</h4>
                  <p className="text-sm text-muted-foreground">
                    Supplements are supplementary to a solid nutrition plan. Focus on whole foods first,
                    then add supplements to fill gaps.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
