import { useState } from "react";
import { useAddBodyMeasurement } from "@/hooks/useQueries";
import { useInternetIdentity } from "@/hooks/useInternetIdentity";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Ruler, Scale } from "lucide-react";
import { toast } from "sonner";

export default function BodyMeasurementsPage() {
  const { identity, login, isLoggingIn, isLoginSuccess } = useInternetIdentity();
  const { mutate: addMeasurement, isPending } = useAddBodyMeasurement();

  const [weight, setWeight] = useState("");
  const [bodyFat, setBodyFat] = useState("");
  const [chest, setChest] = useState("");
  const [waist, setWaist] = useState("");
  const [arms, setArms] = useState("");
  const [thighs, setThighs] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!identity) {
      toast.error("Please log in to track measurements");
      return;
    }

    if (!weight) {
      toast.error("Weight is required");
      return;
    }

    const userId = identity.getPrincipal().toString();

    addMeasurement(
      {
        userId,
        weight: parseFloat(weight),
        bodyFat: bodyFat ? parseFloat(bodyFat) : null,
        chest: chest ? parseFloat(chest) : null,
        waist: waist ? parseFloat(waist) : null,
        arms: arms ? parseFloat(arms) : null,
        thighs: thighs ? parseFloat(thighs) : null,
        photoUrl: null,
      },
      {
        onSuccess: () => {
          toast.success("Measurements saved successfully!");
          setWeight("");
          setBodyFat("");
          setChest("");
          setWaist("");
          setArms("");
          setThighs("");
        },
        onError: (error) => {
          toast.error(`Failed to save measurements: ${error.message}`);
        },
      }
    );
  };

  if (!isLoginSuccess) {
    return (
      <div className="container py-8 md:py-12">
        <div className="max-w-2xl mx-auto">
          <Card className="p-12">
            <div className="text-center space-y-6">
              <div className="h-16 w-16 mx-auto rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center">
                <Ruler className="h-8 w-8 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold mb-2">Track Your Measurements</h3>
                <p className="text-muted-foreground">
                  Log in to track your body measurements and monitor your physical transformation
                </p>
              </div>
              <Button size="lg" onClick={login} disabled={isLoggingIn} className="gap-2">
                {isLoggingIn ? "Logging in..." : "Log In to Track Measurements"}
              </Button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8 md:py-12">
      <div className="space-y-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-secondary to-accent flex items-center justify-center">
            <Ruler className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-display text-4xl md:text-5xl font-bold">Body Measurements</h1>
            <p className="text-muted-foreground">Track your physical transformation over time</p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 max-w-6xl">
        <Card>
          <CardHeader>
            <CardTitle>Add Measurements</CardTitle>
            <CardDescription>Record your current body measurements</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="weight">
                  Weight (lbs) <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="weight"
                  type="number"
                  step="0.1"
                  placeholder="180.5"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="bodyFat">Body Fat Percentage (optional)</Label>
                <Input
                  id="bodyFat"
                  type="number"
                  step="0.1"
                  placeholder="15.5"
                  value={bodyFat}
                  onChange={(e) => setBodyFat(e.target.value)}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="chest">Chest (inches)</Label>
                  <Input
                    id="chest"
                    type="number"
                    step="0.1"
                    placeholder="42.0"
                    value={chest}
                    onChange={(e) => setChest(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="waist">Waist (inches)</Label>
                  <Input
                    id="waist"
                    type="number"
                    step="0.1"
                    placeholder="32.5"
                    value={waist}
                    onChange={(e) => setWaist(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="arms">Arms (inches)</Label>
                  <Input
                    id="arms"
                    type="number"
                    step="0.1"
                    placeholder="16.0"
                    value={arms}
                    onChange={(e) => setArms(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="thighs">Thighs (inches)</Label>
                  <Input
                    id="thighs"
                    type="number"
                    step="0.1"
                    placeholder="24.5"
                    value={thighs}
                    onChange={(e) => setThighs(e.target.value)}
                  />
                </div>
              </div>

              <Button type="submit" className="w-full gap-2" disabled={isPending}>
                {isPending ? "Saving..." : "Save Measurements"}
                <Scale className="h-4 w-4" />
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-secondary/5 to-accent/5 border-secondary/10">
          <CardHeader>
            <CardTitle>Measurement History</CardTitle>
            <CardDescription>Your measurement progress over time</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center py-12">
              <Ruler className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">
                Your measurement history will appear here as you track your progress
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
