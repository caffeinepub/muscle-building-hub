import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calculator, TrendingUp, Activity, Scale, Beef } from "lucide-react";

export default function CalculatorsPage() {
  const [oneRMWeight, setOneRMWeight] = useState("");
  const [oneRMReps, setOneRMReps] = useState("");
  const [oneRMResult, setOneRMResult] = useState<number | null>(null);

  const [bmiHeight, setBmiHeight] = useState("");
  const [bmiWeight, setBmiWeight] = useState("");
  const [bmiResult, setBmiResult] = useState<number | null>(null);

  const [tdeeWeight, setTdeeWeight] = useState("");
  const [tdeeHeight, setTdeeHeight] = useState("");
  const [tdeeAge, setTdeeAge] = useState("");
  const [tdeeGender, setTdeeGender] = useState("male");
  const [tdeeActivity, setTdeeActivity] = useState("moderate");
  const [tdeeResult, setTdeeResult] = useState<number | null>(null);

  const [proteinWeight, setProteinWeight] = useState("");
  const [proteinGoal, setProteinGoal] = useState("muscle");
  const [proteinResult, setProteinResult] = useState<number | null>(null);

  const calculateOneRM = () => {
    const weight = parseFloat(oneRMWeight);
    const reps = parseInt(oneRMReps);
    if (weight && reps) {
      const result = weight * (1 + reps / 30);
      setOneRMResult(Math.round(result * 10) / 10);
    }
  };

  const calculateBMI = () => {
    const heightInches = parseFloat(bmiHeight);
    const weightLbs = parseFloat(bmiWeight);
    if (heightInches && weightLbs) {
      const result = (weightLbs / (heightInches * heightInches)) * 703;
      setBmiResult(Math.round(result * 10) / 10);
    }
  };

  const calculateTDEE = () => {
    const weight = parseFloat(tdeeWeight);
    const height = parseFloat(tdeeHeight);
    const age = parseInt(tdeeAge);
    
    if (weight && height && age) {
      let bmr;
      if (tdeeGender === "male") {
        bmr = 66 + (6.2 * weight) + (12.7 * height) - (6.76 * age);
      } else {
        bmr = 655.1 + (4.35 * weight) + (4.7 * height) - (4.7 * age);
      }

      const activityMultipliers: Record<string, number> = {
        sedentary: 1.2,
        light: 1.375,
        moderate: 1.55,
        active: 1.725,
        veryActive: 1.9,
      };

      const result = bmr * activityMultipliers[tdeeActivity];
      setTdeeResult(Math.round(result));
    }
  };

  const calculateProtein = () => {
    const weight = parseFloat(proteinWeight);
    if (weight) {
      const multipliers: Record<string, number> = {
        maintenance: 0.7,
        muscle: 0.9,
        cutting: 1.0,
      };
      const result = weight * multipliers[proteinGoal];
      setProteinResult(Math.round(result));
    }
  };

  return (
    <div className="container py-8 md:py-12 max-w-5xl">
      <div className="space-y-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-secondary to-accent flex items-center justify-center">
            <Calculator className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-display text-4xl md:text-5xl font-bold">Fitness Calculators</h1>
            <p className="text-muted-foreground">Essential tools for tracking your fitness metrics</p>
          </div>
        </div>
      </div>

      <Tabs defaultValue="oneRM" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4">
          <TabsTrigger value="oneRM">1RM</TabsTrigger>
          <TabsTrigger value="bmi">BMI</TabsTrigger>
          <TabsTrigger value="tdee">TDEE</TabsTrigger>
          <TabsTrigger value="protein">Protein</TabsTrigger>
        </TabsList>

        <TabsContent value="oneRM">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                One-Rep Max Calculator
              </CardTitle>
              <CardDescription>
                Calculate your estimated 1RM based on weight and reps performed
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="weight">Weight Lifted (lbs)</Label>
                  <Input
                    id="weight"
                    type="number"
                    placeholder="225"
                    value={oneRMWeight}
                    onChange={(e) => setOneRMWeight(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reps">Reps Completed</Label>
                  <Input
                    id="reps"
                    type="number"
                    placeholder="5"
                    value={oneRMReps}
                    onChange={(e) => setOneRMReps(e.target.value)}
                  />
                </div>
              </div>

              <Button onClick={calculateOneRM} className="w-full">Calculate</Button>

              {oneRMResult && (
                <div className="p-6 rounded-lg bg-primary/10 border border-primary/20 text-center">
                  <div className="text-sm text-muted-foreground mb-2">Estimated 1RM</div>
                  <div className="text-4xl font-display font-bold text-primary">{oneRMResult} lbs</div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="bmi">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-primary" />
                BMI Calculator
              </CardTitle>
              <CardDescription>Calculate your Body Mass Index</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="height">Height (inches)</Label>
                  <Input
                    id="height"
                    type="number"
                    placeholder="70"
                    value={bmiHeight}
                    onChange={(e) => setBmiHeight(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="weight-bmi">Weight (lbs)</Label>
                  <Input
                    id="weight-bmi"
                    type="number"
                    placeholder="180"
                    value={bmiWeight}
                    onChange={(e) => setBmiWeight(e.target.value)}
                  />
                </div>
              </div>

              <Button onClick={calculateBMI} className="w-full">Calculate</Button>

              {bmiResult && (
                <div className="p-6 rounded-lg bg-primary/10 border border-primary/20 text-center">
                  <div className="text-sm text-muted-foreground mb-2">Your BMI</div>
                  <div className="text-4xl font-display font-bold text-primary">{bmiResult}</div>
                  <div className="text-xs text-muted-foreground mt-2">
                    {bmiResult < 18.5 && "Underweight"}
                    {bmiResult >= 18.5 && bmiResult < 25 && "Normal weight"}
                    {bmiResult >= 25 && bmiResult < 30 && "Overweight"}
                    {bmiResult >= 30 && "Obese"}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tdee">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Scale className="h-5 w-5 text-primary" />
                TDEE Calculator
              </CardTitle>
              <CardDescription>
                Calculate your Total Daily Energy Expenditure
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="tdee-weight">Weight (lbs)</Label>
                  <Input
                    id="tdee-weight"
                    type="number"
                    placeholder="180"
                    value={tdeeWeight}
                    onChange={(e) => setTdeeWeight(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tdee-height">Height (inches)</Label>
                  <Input
                    id="tdee-height"
                    type="number"
                    placeholder="70"
                    value={tdeeHeight}
                    onChange={(e) => setTdeeHeight(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="age">Age</Label>
                  <Input
                    id="age"
                    type="number"
                    placeholder="30"
                    value={tdeeAge}
                    onChange={(e) => setTdeeAge(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gender">Gender</Label>
                  <Select value={tdeeGender} onValueChange={setTdeeGender}>
                    <SelectTrigger id="gender">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="activity">Activity Level</Label>
                <Select value={tdeeActivity} onValueChange={setTdeeActivity}>
                  <SelectTrigger id="activity">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sedentary">Sedentary (little/no exercise)</SelectItem>
                    <SelectItem value="light">Light (1-3 days/week)</SelectItem>
                    <SelectItem value="moderate">Moderate (3-5 days/week)</SelectItem>
                    <SelectItem value="active">Active (6-7 days/week)</SelectItem>
                    <SelectItem value="veryActive">Very Active (intense daily)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button onClick={calculateTDEE} className="w-full">Calculate</Button>

              {tdeeResult && (
                <div className="p-6 rounded-lg bg-primary/10 border border-primary/20 text-center">
                  <div className="text-sm text-muted-foreground mb-2">Your TDEE</div>
                  <div className="text-4xl font-display font-bold text-primary">{tdeeResult} cal</div>
                  <div className="text-xs text-muted-foreground mt-2">
                    Calories per day to maintain current weight
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="protein">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Beef className="h-5 w-5 text-primary" />
                Protein Calculator
              </CardTitle>
              <CardDescription>Calculate your daily protein needs</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="protein-weight">Weight (lbs)</Label>
                  <Input
                    id="protein-weight"
                    type="number"
                    placeholder="180"
                    value={proteinWeight}
                    onChange={(e) => setProteinWeight(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="goal">Goal</Label>
                  <Select value={proteinGoal} onValueChange={setProteinGoal}>
                    <SelectTrigger id="goal">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="maintenance">Maintenance</SelectItem>
                      <SelectItem value="muscle">Muscle Building</SelectItem>
                      <SelectItem value="cutting">Fat Loss</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Button onClick={calculateProtein} className="w-full">Calculate</Button>

              {proteinResult && (
                <div className="p-6 rounded-lg bg-primary/10 border border-primary/20 text-center">
                  <div className="text-sm text-muted-foreground mb-2">Daily Protein Target</div>
                  <div className="text-4xl font-display font-bold text-primary">{proteinResult}g</div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
