import { readFileSync } from 'node:fs';

type Visit = { animal: string; cents: number; evening: boolean };

const visits: Visit[] = JSON.parse(readFileSync('visits.json', 'utf8'));

let total = 0;
for (const visit of visits) {
  // An evening visit costs 15% more, and every third rabbit is free.
  const rabbitsSoFar = visits
    .slice(0, visits.indexOf(visit) + 1)
    .filter((other) => other.animal === 'rabbit').length;
  const free = visit.animal === 'rabbit' && rabbitsSoFar % 3 === 0;
  const price = visit.evening ? Math.round(visit.cents * 1.15) : visit.cents;
  total += free ? 0 : price;
}

console.log(`Total: ${(total / 100).toFixed(2)} EUR`);
