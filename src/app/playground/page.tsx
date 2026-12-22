import HockeyCalculator from "@/components/HockeyCalculator";

export const metadata = { title: "Playground" };

export default function PlaygroundPage() {
  return (
    <main className="container-wide page narrow-page">
      <header className="page-header">
        <p className="eyebrow">Playground</p>
        <h1>Behind the <span className="gradient-text">score.</span></h1>
        <p>As a Golden Knights fan, I like comparing goalies who faced different numbers of shots. Try a pair of sample stat lines from the rink.</p>
      </header>
      <HockeyCalculator />
    </main>
  );
}
