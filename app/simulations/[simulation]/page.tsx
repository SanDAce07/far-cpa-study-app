import { SimulationPlayerClient } from "@/components/SimulationPlayerClient";
import { getSimulation, simulations } from "@/data/simulations";
import { notFound } from "next/navigation";

export const dynamicParams = false;

export function generateStaticParams() {
  return simulations.map((simulation) => ({
    simulation: simulation.id,
  }));
}

export default async function SimulationPage({
  params,
}: {
  params: Promise<{ simulation: string }>;
}) {
  const { simulation: simulationId } = await params;
  const simulation = getSimulation(simulationId);

  if (!simulation) {
    notFound();
  }

  return <SimulationPlayerClient simulation={simulation} />;
}
