import {
  implies,
  parse,
  parseRequired,
} from './permission.ts';

// One user's grants, as they come in the token.
const grants = [
  '*:invoice',
  'read:report',
  'export:report:*',
].map(parse);

const can = (text: string): boolean => {
  const required = parseRequired(text);
  return grants.some((grant) => implies(grant, required));
};

const cases = [
  'update:invoice', // *:invoice
  'update:invoice:drink', // *:invoice has no sub
  'read:report', // read:report
  'read:report:pdf', // read:report has no sub
  'export:report:pdf', // export:report:*
  'export:report', // export:report:* needs a sub
  'delete:report', // no grant covers it
];
for (const text of cases) {
  const answer = can(text) ? 'allowed' : 'denied';
  console.log(text.padEnd(21), answer);
}

const invalid = ['read:*', 'read', 'update:invoice:*'];
for (const bad of invalid) {
  try {
    can(bad);
  } catch (error) {
    console.log((error as Error).message);
  }
}
