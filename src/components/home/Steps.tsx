import { processSteps } from "@/content/process";
import { getT } from "@/i18n/server";
import { Stagger, StaggerItem } from "../motion";

export async function Steps() {
  const t = await getT();
  const steps = t.deep(processSteps);
  return (
    <Stagger as="ol" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((s, i) => (
        <StaggerItem as="li" key={s.title} className="card relative flex flex-col gap-2 p-5">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-lg font-extrabold text-white">
            {i + 1}
          </span>
          <h3 className="text-[17px] font-semibold text-brand">{s.title}</h3>
          <p className="text-sm text-ink-soft">{s.text}</p>
          {i < steps.length - 1 && (
            <span aria-hidden className="absolute -right-3 top-9 hidden h-0.5 w-6 bg-accent lg:block" />
          )}
        </StaggerItem>
      ))}
    </Stagger>
  );
}
