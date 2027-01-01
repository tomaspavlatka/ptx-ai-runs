// Writes repo/prices.ts: the price list of an invented vet clinic, about 3,000 lines.
// Every function does what its comment says, except one near the end.
import { writeFileSync } from 'node:fs';

const WRONG = 'parrotWoundCarePrice';

type Maker = (name: string, animal: string, n: number) => string;

const services: [string, Maker][] = [
  ['Checkup', (name, animal, n) => `
/**
 * Checkup for a ${animal}.
 * The first 15 minutes are in the base price. Every further 15 minutes, also started ones, cost ${6 + (n % 5)} euros.
 */
export function ${name}(minutes: number): number {
  const base = ${28 + n};
  const included = 15;
  if (minutes <= included) {
    return base;
  }
  const blocks = Math.ceil((minutes - included) / 15);
  return base + blocks * ${6 + (n % 5)};
}`],
  ['Vaccination', (name, animal, n) => `
/**
 * Vaccination for a ${animal}.
 * From the third vaccine in one visit, each vaccine costs ${3 + (n % 3)} euros less.
 */
export function ${name}(vaccines: string[]): number {
  const full = ${19 + n};
  let total = 0;
  vaccines.forEach((vaccine, index) => {
    if (vaccine.trim() === '') {
      throw new Error('A vaccine needs a name');
    }
    total += index < 2 ? full : full - ${3 + (n % 3)};
  });
  return total;
}`],
  ['Dental', (name, animal, n) => `
/**
 * Cleaning the teeth of a ${animal}.
 * Each removed tooth costs ${11 + (n % 7)} euros. The total is never more than ${240 + n * 10} euros.
 */
export function ${name}(removedTeeth: number): number {
  const cleaning = ${65 + n * 2};
  const removing = removedTeeth * ${11 + (n % 7)};
  const limit = ${240 + n * 10};
  return Math.min(cleaning + removing, limit);
}`],
  ['Boarding', (name, animal, n) => `
/**
 * A ${animal} stays at the clinic.
 * A stay of 7 nights or more is ${5 + (n % 4) * 5} percent cheaper. Food is not part of that discount.
 */
export function ${name}(nights: number, foodPerNight: number): number {
  const room = nights * ${17 + n};
  const food = nights * foodPerNight;
  const factor = nights >= 7 ? ${(1 - (5 + (n % 4) * 5) / 100).toFixed(2)} : 1;
  return Math.round(room * factor + food);
}`],
  ['Surgery', (name, animal, n) => `
/**
 * Surgery for a ${animal}.
 * A second vet costs ${70 + n * 3} euros. An emergency makes the whole price ${20 + (n % 3) * 10} percent higher.
 */
export function ${name}(options: { hours: number; secondVet: boolean; emergency: boolean }): number {
  let price = options.hours * ${110 + n * 4};
  if (options.secondVet) {
    price += ${70 + n * 3};
  }
  if (options.emergency) {
    price *= ${(1 + (20 + (n % 3) * 10) / 100).toFixed(2)};
  }
  return Math.round(price);
}`],
  ['LabTest', (name, animal, n) => `
/**
 * Lab tests for a ${animal}.
 * The lab takes one fee of ${8 + (n % 6)} euros per visit, not per sample. Without samples there is nothing to pay.
 */
export function ${name}(samples: { kind: 'blood' | 'urine' | 'skin' }[]): number {
  if (samples.length === 0) {
    return 0;
  }
  const prices = { blood: ${22 + n}, urine: ${14 + n}, skin: ${18 + n} };
  const tests = samples.reduce((sum, sample) => sum + prices[sample.kind], 0);
  return tests + ${8 + (n % 6)};
}`],
  ['WoundCare', (name, animal, n) => `
/**
 * Cleaning and covering a wound of a ${animal}.
 * A visit to check the same wound within 10 days costs ${9 + (n % 4)} euros less.
 */
export function ${name}(size: 'small' | 'large', daysSinceLastVisit?: number): number {
  const price = size === 'large' ? ${52 + n} : ${31 + n};
  const isCheck = daysSinceLastVisit !== undefined && daysSinceLastVisit <= 10;
  return isCheck ? price ${name === WRONG ? '+' : '-'} ${9 + (n % 4)} : price;
}`],
  ['HomeVisit', (name, animal, n) => `
/**
 * A vet visits a ${animal} at home.
 * The first 5 kilometers are free. From 20:00 on, the visit costs ${15 + (n % 5)} euros more.
 */
export function ${name}(kilometers: number, startHour: number): number {
  const visit = ${45 + n};
  const paidKilometers = Math.max(0, kilometers - 5);
  const evening = startHour >= 20 ? ${15 + (n % 5)} : 0;
  return visit + paidKilometers * 2 + evening;
}`],
  ['Medicine', (name, animal, n) => `
/**
 * Medicine for a ${animal}, counted in whole packs.
 * The dose depends on the weight, and a pack has ${10 + (n % 3) * 10} tablets.
 */
export function ${name}(weightKg: number, days: number): number {
  if (weightKg <= 0 || days <= 0) {
    throw new Error('Weight and days must be more than 0');
  }
  const tabletsPerDay = Math.ceil(weightKg / ${4 + (n % 4)});
  const packs = Math.ceil((tabletsPerDay * days) / ${10 + (n % 3) * 10});
  return packs * ${12 + n};
}`],
  ['Grooming', (name, animal, n) => `
/**
 * Washing and brushing a ${animal}.
 * Nails cost ${7 + (n % 4)} euros, but they are free together with a bath.
 */
export function ${name}(wants: { bath: boolean; brush: boolean; nails: boolean }): number {
  let price = 0;
  if (wants.bath) {
    price += ${24 + n};
  }
  if (wants.brush) {
    price += ${13 + n};
  }
  if (wants.nails && !wants.bath) {
    price += ${7 + (n % 4)};
  }
  return price;
}`],
  ['Chip', (name, animal, n) => `
/**
 * A chip for a ${animal}, with the entry in the register.
 * An animal from a shelter gets the chip for half the price. The register always costs ${4 + (n % 3)} euros.
 */
export function ${name}(fromShelter: boolean): number {
  const chip = ${30 + n * 2};
  const register = ${4 + (n % 3)};
  return (fromShelter ? chip / 2 : chip) + register;
}`],
  ['Therapy', (name, animal, n) => `
/**
 * Movement therapy for a ${animal}, paid in blocks.
 * Every ${5 + (n % 3)}th session is free.
 */
export function ${name}(sessions: number): number {
  const free = Math.floor(sessions / ${5 + (n % 3)});
  return (sessions - free) * ${33 + n};
}`],
  ['Certificate', (name, animal, n) => `
/**
 * Travel papers for a ${animal}.
 * Papers that are needed in less than 3 days cost ${18 + (n % 5)} euros more.
 */
export function ${name}(countries: string[], daysLeft: number): number {
  const papers = countries.length * ${16 + n};
  if (papers === 0) {
    return 0;
  }
  return daysLeft < 3 ? papers + ${18 + (n % 5)} : papers;
}`],
  ['XRay', (name, animal, n) => `
/**
 * X-rays of a ${animal}.
 * The first picture costs ${48 + n} euros, each further one ${21 + n} euros.
 */
export function ${name}(pictures: number): number {
  if (pictures < 1) {
    return 0;
  }
  return ${48 + n} + (pictures - 1) * ${21 + n};
}`],
  ['Food', (name, animal, n) => `
/**
 * Special food for a ${animal}.
 * An order of ${50 + (n % 4) * 10} euros or more is delivered for free, otherwise the delivery costs 6 euros.
 */
export function ${name}(bags: number): number {
  const food = bags * ${13 + n};
  const delivery = food >= ${50 + (n % 4) * 10} ? 0 : 6;
  return bags === 0 ? 0 : food + delivery;
}`],
];

const animals = ['Dog', 'Cat', 'Rabbit', 'Hamster', 'Ferret', 'Tortoise', 'Pony', 'Goat', 'Hedgehog', 'Sheep', 'Gecko', 'Budgie', 'Chicken', 'Donkey', 'Mouse', 'Parrot'];

const parts = ['// All prices of the clinic, in euros. The comment above each function is the rule that the clinic agreed on.'];
animals.forEach((animal, row) => {
  parts.push(`\n// ---- ${animal} ----`);
  services.forEach(([service, make], column) => {
    parts.push(make(`${animal.toLowerCase()}${service}Price`, animal.toLowerCase(), row * 2 + column % 4));
  });
});
writeFileSync(new URL('./repo/prices.ts', import.meta.url), `${parts.join('\n')}\n`);
