// All prices of the clinic, in euros. The comment above each function is the rule that the clinic agreed on.

// ---- Dog ----

/**
 * Checkup for a dog.
 * The first 15 minutes are in the base price. Every further 15 minutes, also started ones, cost 6 euros.
 */
export function dogCheckupPrice(minutes: number): number {
  const base = 28;
  const included = 15;
  if (minutes <= included) {
    return base;
  }
  const blocks = Math.ceil((minutes - included) / 15);
  return base + blocks * 6;
}

/**
 * Vaccination for a dog.
 * From the third vaccine in one visit, each vaccine costs 4 euros less.
 */
export function dogVaccinationPrice(vaccines: string[]): number {
  const full = 20;
  let total = 0;
  vaccines.forEach((vaccine, index) => {
    if (vaccine.trim() === '') {
      throw new Error('A vaccine needs a name');
    }
    total += index < 2 ? full : full - 4;
  });
  return total;
}

/**
 * Cleaning the teeth of a dog.
 * Each removed tooth costs 13 euros. The total is never more than 260 euros.
 */
export function dogDentalPrice(removedTeeth: number): number {
  const cleaning = 69;
  const removing = removedTeeth * 13;
  const limit = 260;
  return Math.min(cleaning + removing, limit);
}

/**
 * A dog stays at the clinic.
 * A stay of 7 nights or more is 20 percent cheaper. Food is not part of that discount.
 */
export function dogBoardingPrice(nights: number, foodPerNight: number): number {
  const room = nights * 20;
  const food = nights * foodPerNight;
  const factor = nights >= 7 ? 0.80 : 1;
  return Math.round(room * factor + food);
}

/**
 * Surgery for a dog.
 * A second vet costs 70 euros. An emergency makes the whole price 20 percent higher.
 */
export function dogSurgeryPrice(options: { hours: number; secondVet: boolean; emergency: boolean }): number {
  let price = options.hours * 110;
  if (options.secondVet) {
    price += 70;
  }
  if (options.emergency) {
    price *= 1.20;
  }
  return Math.round(price);
}

/**
 * Lab tests for a dog.
 * The lab takes one fee of 9 euros per visit, not per sample. Without samples there is nothing to pay.
 */
export function dogLabTestPrice(samples: { kind: 'blood' | 'urine' | 'skin' }[]): number {
  if (samples.length === 0) {
    return 0;
  }
  const prices = { blood: 23, urine: 15, skin: 19 };
  const tests = samples.reduce((sum, sample) => sum + prices[sample.kind], 0);
  return tests + 9;
}

/**
 * Cleaning and covering a wound of a dog.
 * A visit to check the same wound within 10 days costs 11 euros less.
 */
export function dogWoundCarePrice(size: 'small' | 'large', daysSinceLastVisit?: number): number {
  const price = size === 'large' ? 54 : 33;
  const isCheck = daysSinceLastVisit !== undefined && daysSinceLastVisit <= 10;
  return isCheck ? price - 11 : price;
}

/**
 * A vet visits a dog at home.
 * The first 5 kilometers are free. From 20:00 on, the visit costs 18 euros more.
 */
export function dogHomeVisitPrice(kilometers: number, startHour: number): number {
  const visit = 48;
  const paidKilometers = Math.max(0, kilometers - 5);
  const evening = startHour >= 20 ? 18 : 0;
  return visit + paidKilometers * 2 + evening;
}

/**
 * Medicine for a dog, counted in whole packs.
 * The dose depends on the weight, and a pack has 10 tablets.
 */
export function dogMedicinePrice(weightKg: number, days: number): number {
  if (weightKg <= 0 || days <= 0) {
    throw new Error('Weight and days must be more than 0');
  }
  const tabletsPerDay = Math.ceil(weightKg / 4);
  const packs = Math.ceil((tabletsPerDay * days) / 10);
  return packs * 12;
}

/**
 * Washing and brushing a dog.
 * Nails cost 8 euros, but they are free together with a bath.
 */
export function dogGroomingPrice(wants: { bath: boolean; brush: boolean; nails: boolean }): number {
  let price = 0;
  if (wants.bath) {
    price += 25;
  }
  if (wants.brush) {
    price += 14;
  }
  if (wants.nails && !wants.bath) {
    price += 8;
  }
  return price;
}

/**
 * A chip for a dog, with the entry in the register.
 * An animal from a shelter gets the chip for half the price. The register always costs 6 euros.
 */
export function dogChipPrice(fromShelter: boolean): number {
  const chip = 34;
  const register = 6;
  return (fromShelter ? chip / 2 : chip) + register;
}

/**
 * Movement therapy for a dog, paid in blocks.
 * Every 5th session is free.
 */
export function dogTherapyPrice(sessions: number): number {
  const free = Math.floor(sessions / 5);
  return (sessions - free) * 36;
}

/**
 * Travel papers for a dog.
 * Papers that are needed in less than 3 days cost 18 euros more.
 */
export function dogCertificatePrice(countries: string[], daysLeft: number): number {
  const papers = countries.length * 16;
  if (papers === 0) {
    return 0;
  }
  return daysLeft < 3 ? papers + 18 : papers;
}

/**
 * X-rays of a dog.
 * The first picture costs 49 euros, each further one 22 euros.
 */
export function dogXRayPrice(pictures: number): number {
  if (pictures < 1) {
    return 0;
  }
  return 49 + (pictures - 1) * 22;
}

/**
 * Special food for a dog.
 * An order of 70 euros or more is delivered for free, otherwise the delivery costs 6 euros.
 */
export function dogFoodPrice(bags: number): number {
  const food = bags * 15;
  const delivery = food >= 70 ? 0 : 6;
  return bags === 0 ? 0 : food + delivery;
}

// ---- Cat ----

/**
 * Checkup for a cat.
 * The first 15 minutes are in the base price. Every further 15 minutes, also started ones, cost 8 euros.
 */
export function catCheckupPrice(minutes: number): number {
  const base = 30;
  const included = 15;
  if (minutes <= included) {
    return base;
  }
  const blocks = Math.ceil((minutes - included) / 15);
  return base + blocks * 8;
}

/**
 * Vaccination for a cat.
 * From the third vaccine in one visit, each vaccine costs 3 euros less.
 */
export function catVaccinationPrice(vaccines: string[]): number {
  const full = 22;
  let total = 0;
  vaccines.forEach((vaccine, index) => {
    if (vaccine.trim() === '') {
      throw new Error('A vaccine needs a name');
    }
    total += index < 2 ? full : full - 3;
  });
  return total;
}

/**
 * Cleaning the teeth of a cat.
 * Each removed tooth costs 15 euros. The total is never more than 280 euros.
 */
export function catDentalPrice(removedTeeth: number): number {
  const cleaning = 73;
  const removing = removedTeeth * 15;
  const limit = 280;
  return Math.min(cleaning + removing, limit);
}

/**
 * A cat stays at the clinic.
 * A stay of 7 nights or more is 10 percent cheaper. Food is not part of that discount.
 */
export function catBoardingPrice(nights: number, foodPerNight: number): number {
  const room = nights * 22;
  const food = nights * foodPerNight;
  const factor = nights >= 7 ? 0.90 : 1;
  return Math.round(room * factor + food);
}

/**
 * Surgery for a cat.
 * A second vet costs 76 euros. An emergency makes the whole price 40 percent higher.
 */
export function catSurgeryPrice(options: { hours: number; secondVet: boolean; emergency: boolean }): number {
  let price = options.hours * 118;
  if (options.secondVet) {
    price += 76;
  }
  if (options.emergency) {
    price *= 1.40;
  }
  return Math.round(price);
}

/**
 * Lab tests for a cat.
 * The lab takes one fee of 11 euros per visit, not per sample. Without samples there is nothing to pay.
 */
export function catLabTestPrice(samples: { kind: 'blood' | 'urine' | 'skin' }[]): number {
  if (samples.length === 0) {
    return 0;
  }
  const prices = { blood: 25, urine: 17, skin: 21 };
  const tests = samples.reduce((sum, sample) => sum + prices[sample.kind], 0);
  return tests + 11;
}

/**
 * Cleaning and covering a wound of a cat.
 * A visit to check the same wound within 10 days costs 9 euros less.
 */
export function catWoundCarePrice(size: 'small' | 'large', daysSinceLastVisit?: number): number {
  const price = size === 'large' ? 56 : 35;
  const isCheck = daysSinceLastVisit !== undefined && daysSinceLastVisit <= 10;
  return isCheck ? price - 9 : price;
}

/**
 * A vet visits a cat at home.
 * The first 5 kilometers are free. From 20:00 on, the visit costs 15 euros more.
 */
export function catHomeVisitPrice(kilometers: number, startHour: number): number {
  const visit = 50;
  const paidKilometers = Math.max(0, kilometers - 5);
  const evening = startHour >= 20 ? 15 : 0;
  return visit + paidKilometers * 2 + evening;
}

/**
 * Medicine for a cat, counted in whole packs.
 * The dose depends on the weight, and a pack has 30 tablets.
 */
export function catMedicinePrice(weightKg: number, days: number): number {
  if (weightKg <= 0 || days <= 0) {
    throw new Error('Weight and days must be more than 0');
  }
  const tabletsPerDay = Math.ceil(weightKg / 6);
  const packs = Math.ceil((tabletsPerDay * days) / 30);
  return packs * 14;
}

/**
 * Washing and brushing a cat.
 * Nails cost 10 euros, but they are free together with a bath.
 */
export function catGroomingPrice(wants: { bath: boolean; brush: boolean; nails: boolean }): number {
  let price = 0;
  if (wants.bath) {
    price += 27;
  }
  if (wants.brush) {
    price += 16;
  }
  if (wants.nails && !wants.bath) {
    price += 10;
  }
  return price;
}

/**
 * A chip for a cat, with the entry in the register.
 * An animal from a shelter gets the chip for half the price. The register always costs 5 euros.
 */
export function catChipPrice(fromShelter: boolean): number {
  const chip = 38;
  const register = 5;
  return (fromShelter ? chip / 2 : chip) + register;
}

/**
 * Movement therapy for a cat, paid in blocks.
 * Every 7th session is free.
 */
export function catTherapyPrice(sessions: number): number {
  const free = Math.floor(sessions / 7);
  return (sessions - free) * 38;
}

/**
 * Travel papers for a cat.
 * Papers that are needed in less than 3 days cost 20 euros more.
 */
export function catCertificatePrice(countries: string[], daysLeft: number): number {
  const papers = countries.length * 18;
  if (papers === 0) {
    return 0;
  }
  return daysLeft < 3 ? papers + 20 : papers;
}

/**
 * X-rays of a cat.
 * The first picture costs 51 euros, each further one 24 euros.
 */
export function catXRayPrice(pictures: number): number {
  if (pictures < 1) {
    return 0;
  }
  return 51 + (pictures - 1) * 24;
}

/**
 * Special food for a cat.
 * An order of 50 euros or more is delivered for free, otherwise the delivery costs 6 euros.
 */
export function catFoodPrice(bags: number): number {
  const food = bags * 17;
  const delivery = food >= 50 ? 0 : 6;
  return bags === 0 ? 0 : food + delivery;
}

// ---- Rabbit ----

/**
 * Checkup for a rabbit.
 * The first 15 minutes are in the base price. Every further 15 minutes, also started ones, cost 10 euros.
 */
export function rabbitCheckupPrice(minutes: number): number {
  const base = 32;
  const included = 15;
  if (minutes <= included) {
    return base;
  }
  const blocks = Math.ceil((minutes - included) / 15);
  return base + blocks * 10;
}

/**
 * Vaccination for a rabbit.
 * From the third vaccine in one visit, each vaccine costs 5 euros less.
 */
export function rabbitVaccinationPrice(vaccines: string[]): number {
  const full = 24;
  let total = 0;
  vaccines.forEach((vaccine, index) => {
    if (vaccine.trim() === '') {
      throw new Error('A vaccine needs a name');
    }
    total += index < 2 ? full : full - 5;
  });
  return total;
}

/**
 * Cleaning the teeth of a rabbit.
 * Each removed tooth costs 17 euros. The total is never more than 300 euros.
 */
export function rabbitDentalPrice(removedTeeth: number): number {
  const cleaning = 77;
  const removing = removedTeeth * 17;
  const limit = 300;
  return Math.min(cleaning + removing, limit);
}

/**
 * A rabbit stays at the clinic.
 * A stay of 7 nights or more is 20 percent cheaper. Food is not part of that discount.
 */
export function rabbitBoardingPrice(nights: number, foodPerNight: number): number {
  const room = nights * 24;
  const food = nights * foodPerNight;
  const factor = nights >= 7 ? 0.80 : 1;
  return Math.round(room * factor + food);
}

/**
 * Surgery for a rabbit.
 * A second vet costs 82 euros. An emergency makes the whole price 30 percent higher.
 */
export function rabbitSurgeryPrice(options: { hours: number; secondVet: boolean; emergency: boolean }): number {
  let price = options.hours * 126;
  if (options.secondVet) {
    price += 82;
  }
  if (options.emergency) {
    price *= 1.30;
  }
  return Math.round(price);
}

/**
 * Lab tests for a rabbit.
 * The lab takes one fee of 13 euros per visit, not per sample. Without samples there is nothing to pay.
 */
export function rabbitLabTestPrice(samples: { kind: 'blood' | 'urine' | 'skin' }[]): number {
  if (samples.length === 0) {
    return 0;
  }
  const prices = { blood: 27, urine: 19, skin: 23 };
  const tests = samples.reduce((sum, sample) => sum + prices[sample.kind], 0);
  return tests + 13;
}

/**
 * Cleaning and covering a wound of a rabbit.
 * A visit to check the same wound within 10 days costs 11 euros less.
 */
export function rabbitWoundCarePrice(size: 'small' | 'large', daysSinceLastVisit?: number): number {
  const price = size === 'large' ? 58 : 37;
  const isCheck = daysSinceLastVisit !== undefined && daysSinceLastVisit <= 10;
  return isCheck ? price - 11 : price;
}

/**
 * A vet visits a rabbit at home.
 * The first 5 kilometers are free. From 20:00 on, the visit costs 17 euros more.
 */
export function rabbitHomeVisitPrice(kilometers: number, startHour: number): number {
  const visit = 52;
  const paidKilometers = Math.max(0, kilometers - 5);
  const evening = startHour >= 20 ? 17 : 0;
  return visit + paidKilometers * 2 + evening;
}

/**
 * Medicine for a rabbit, counted in whole packs.
 * The dose depends on the weight, and a pack has 20 tablets.
 */
export function rabbitMedicinePrice(weightKg: number, days: number): number {
  if (weightKg <= 0 || days <= 0) {
    throw new Error('Weight and days must be more than 0');
  }
  const tabletsPerDay = Math.ceil(weightKg / 4);
  const packs = Math.ceil((tabletsPerDay * days) / 20);
  return packs * 16;
}

/**
 * Washing and brushing a rabbit.
 * Nails cost 8 euros, but they are free together with a bath.
 */
export function rabbitGroomingPrice(wants: { bath: boolean; brush: boolean; nails: boolean }): number {
  let price = 0;
  if (wants.bath) {
    price += 29;
  }
  if (wants.brush) {
    price += 18;
  }
  if (wants.nails && !wants.bath) {
    price += 8;
  }
  return price;
}

/**
 * A chip for a rabbit, with the entry in the register.
 * An animal from a shelter gets the chip for half the price. The register always costs 4 euros.
 */
export function rabbitChipPrice(fromShelter: boolean): number {
  const chip = 42;
  const register = 4;
  return (fromShelter ? chip / 2 : chip) + register;
}

/**
 * Movement therapy for a rabbit, paid in blocks.
 * Every 6th session is free.
 */
export function rabbitTherapyPrice(sessions: number): number {
  const free = Math.floor(sessions / 6);
  return (sessions - free) * 40;
}

/**
 * Travel papers for a rabbit.
 * Papers that are needed in less than 3 days cost 22 euros more.
 */
export function rabbitCertificatePrice(countries: string[], daysLeft: number): number {
  const papers = countries.length * 20;
  if (papers === 0) {
    return 0;
  }
  return daysLeft < 3 ? papers + 22 : papers;
}

/**
 * X-rays of a rabbit.
 * The first picture costs 53 euros, each further one 26 euros.
 */
export function rabbitXRayPrice(pictures: number): number {
  if (pictures < 1) {
    return 0;
  }
  return 53 + (pictures - 1) * 26;
}

/**
 * Special food for a rabbit.
 * An order of 70 euros or more is delivered for free, otherwise the delivery costs 6 euros.
 */
export function rabbitFoodPrice(bags: number): number {
  const food = bags * 19;
  const delivery = food >= 70 ? 0 : 6;
  return bags === 0 ? 0 : food + delivery;
}

// ---- Hamster ----

/**
 * Checkup for a hamster.
 * The first 15 minutes are in the base price. Every further 15 minutes, also started ones, cost 7 euros.
 */
export function hamsterCheckupPrice(minutes: number): number {
  const base = 34;
  const included = 15;
  if (minutes <= included) {
    return base;
  }
  const blocks = Math.ceil((minutes - included) / 15);
  return base + blocks * 7;
}

/**
 * Vaccination for a hamster.
 * From the third vaccine in one visit, each vaccine costs 4 euros less.
 */
export function hamsterVaccinationPrice(vaccines: string[]): number {
  const full = 26;
  let total = 0;
  vaccines.forEach((vaccine, index) => {
    if (vaccine.trim() === '') {
      throw new Error('A vaccine needs a name');
    }
    total += index < 2 ? full : full - 4;
  });
  return total;
}

/**
 * Cleaning the teeth of a hamster.
 * Each removed tooth costs 12 euros. The total is never more than 320 euros.
 */
export function hamsterDentalPrice(removedTeeth: number): number {
  const cleaning = 81;
  const removing = removedTeeth * 12;
  const limit = 320;
  return Math.min(cleaning + removing, limit);
}

/**
 * A hamster stays at the clinic.
 * A stay of 7 nights or more is 10 percent cheaper. Food is not part of that discount.
 */
export function hamsterBoardingPrice(nights: number, foodPerNight: number): number {
  const room = nights * 26;
  const food = nights * foodPerNight;
  const factor = nights >= 7 ? 0.90 : 1;
  return Math.round(room * factor + food);
}

/**
 * Surgery for a hamster.
 * A second vet costs 88 euros. An emergency makes the whole price 20 percent higher.
 */
export function hamsterSurgeryPrice(options: { hours: number; secondVet: boolean; emergency: boolean }): number {
  let price = options.hours * 134;
  if (options.secondVet) {
    price += 88;
  }
  if (options.emergency) {
    price *= 1.20;
  }
  return Math.round(price);
}

/**
 * Lab tests for a hamster.
 * The lab takes one fee of 9 euros per visit, not per sample. Without samples there is nothing to pay.
 */
export function hamsterLabTestPrice(samples: { kind: 'blood' | 'urine' | 'skin' }[]): number {
  if (samples.length === 0) {
    return 0;
  }
  const prices = { blood: 29, urine: 21, skin: 25 };
  const tests = samples.reduce((sum, sample) => sum + prices[sample.kind], 0);
  return tests + 9;
}

/**
 * Cleaning and covering a wound of a hamster.
 * A visit to check the same wound within 10 days costs 9 euros less.
 */
export function hamsterWoundCarePrice(size: 'small' | 'large', daysSinceLastVisit?: number): number {
  const price = size === 'large' ? 60 : 39;
  const isCheck = daysSinceLastVisit !== undefined && daysSinceLastVisit <= 10;
  return isCheck ? price - 9 : price;
}

/**
 * A vet visits a hamster at home.
 * The first 5 kilometers are free. From 20:00 on, the visit costs 19 euros more.
 */
export function hamsterHomeVisitPrice(kilometers: number, startHour: number): number {
  const visit = 54;
  const paidKilometers = Math.max(0, kilometers - 5);
  const evening = startHour >= 20 ? 19 : 0;
  return visit + paidKilometers * 2 + evening;
}

/**
 * Medicine for a hamster, counted in whole packs.
 * The dose depends on the weight, and a pack has 10 tablets.
 */
export function hamsterMedicinePrice(weightKg: number, days: number): number {
  if (weightKg <= 0 || days <= 0) {
    throw new Error('Weight and days must be more than 0');
  }
  const tabletsPerDay = Math.ceil(weightKg / 6);
  const packs = Math.ceil((tabletsPerDay * days) / 10);
  return packs * 18;
}

/**
 * Washing and brushing a hamster.
 * Nails cost 10 euros, but they are free together with a bath.
 */
export function hamsterGroomingPrice(wants: { bath: boolean; brush: boolean; nails: boolean }): number {
  let price = 0;
  if (wants.bath) {
    price += 31;
  }
  if (wants.brush) {
    price += 20;
  }
  if (wants.nails && !wants.bath) {
    price += 10;
  }
  return price;
}

/**
 * A chip for a hamster, with the entry in the register.
 * An animal from a shelter gets the chip for half the price. The register always costs 6 euros.
 */
export function hamsterChipPrice(fromShelter: boolean): number {
  const chip = 46;
  const register = 6;
  return (fromShelter ? chip / 2 : chip) + register;
}

/**
 * Movement therapy for a hamster, paid in blocks.
 * Every 5th session is free.
 */
export function hamsterTherapyPrice(sessions: number): number {
  const free = Math.floor(sessions / 5);
  return (sessions - free) * 42;
}

/**
 * Travel papers for a hamster.
 * Papers that are needed in less than 3 days cost 19 euros more.
 */
export function hamsterCertificatePrice(countries: string[], daysLeft: number): number {
  const papers = countries.length * 22;
  if (papers === 0) {
    return 0;
  }
  return daysLeft < 3 ? papers + 19 : papers;
}

/**
 * X-rays of a hamster.
 * The first picture costs 55 euros, each further one 28 euros.
 */
export function hamsterXRayPrice(pictures: number): number {
  if (pictures < 1) {
    return 0;
  }
  return 55 + (pictures - 1) * 28;
}

/**
 * Special food for a hamster.
 * An order of 50 euros or more is delivered for free, otherwise the delivery costs 6 euros.
 */
export function hamsterFoodPrice(bags: number): number {
  const food = bags * 21;
  const delivery = food >= 50 ? 0 : 6;
  return bags === 0 ? 0 : food + delivery;
}

// ---- Ferret ----

/**
 * Checkup for a ferret.
 * The first 15 minutes are in the base price. Every further 15 minutes, also started ones, cost 9 euros.
 */
export function ferretCheckupPrice(minutes: number): number {
  const base = 36;
  const included = 15;
  if (minutes <= included) {
    return base;
  }
  const blocks = Math.ceil((minutes - included) / 15);
  return base + blocks * 9;
}

/**
 * Vaccination for a ferret.
 * From the third vaccine in one visit, each vaccine costs 3 euros less.
 */
export function ferretVaccinationPrice(vaccines: string[]): number {
  const full = 28;
  let total = 0;
  vaccines.forEach((vaccine, index) => {
    if (vaccine.trim() === '') {
      throw new Error('A vaccine needs a name');
    }
    total += index < 2 ? full : full - 3;
  });
  return total;
}

/**
 * Cleaning the teeth of a ferret.
 * Each removed tooth costs 14 euros. The total is never more than 340 euros.
 */
export function ferretDentalPrice(removedTeeth: number): number {
  const cleaning = 85;
  const removing = removedTeeth * 14;
  const limit = 340;
  return Math.min(cleaning + removing, limit);
}

/**
 * A ferret stays at the clinic.
 * A stay of 7 nights or more is 20 percent cheaper. Food is not part of that discount.
 */
export function ferretBoardingPrice(nights: number, foodPerNight: number): number {
  const room = nights * 28;
  const food = nights * foodPerNight;
  const factor = nights >= 7 ? 0.80 : 1;
  return Math.round(room * factor + food);
}

/**
 * Surgery for a ferret.
 * A second vet costs 94 euros. An emergency makes the whole price 40 percent higher.
 */
export function ferretSurgeryPrice(options: { hours: number; secondVet: boolean; emergency: boolean }): number {
  let price = options.hours * 142;
  if (options.secondVet) {
    price += 94;
  }
  if (options.emergency) {
    price *= 1.40;
  }
  return Math.round(price);
}

/**
 * Lab tests for a ferret.
 * The lab takes one fee of 11 euros per visit, not per sample. Without samples there is nothing to pay.
 */
export function ferretLabTestPrice(samples: { kind: 'blood' | 'urine' | 'skin' }[]): number {
  if (samples.length === 0) {
    return 0;
  }
  const prices = { blood: 31, urine: 23, skin: 27 };
  const tests = samples.reduce((sum, sample) => sum + prices[sample.kind], 0);
  return tests + 11;
}

/**
 * Cleaning and covering a wound of a ferret.
 * A visit to check the same wound within 10 days costs 11 euros less.
 */
export function ferretWoundCarePrice(size: 'small' | 'large', daysSinceLastVisit?: number): number {
  const price = size === 'large' ? 62 : 41;
  const isCheck = daysSinceLastVisit !== undefined && daysSinceLastVisit <= 10;
  return isCheck ? price - 11 : price;
}

/**
 * A vet visits a ferret at home.
 * The first 5 kilometers are free. From 20:00 on, the visit costs 16 euros more.
 */
export function ferretHomeVisitPrice(kilometers: number, startHour: number): number {
  const visit = 56;
  const paidKilometers = Math.max(0, kilometers - 5);
  const evening = startHour >= 20 ? 16 : 0;
  return visit + paidKilometers * 2 + evening;
}

/**
 * Medicine for a ferret, counted in whole packs.
 * The dose depends on the weight, and a pack has 30 tablets.
 */
export function ferretMedicinePrice(weightKg: number, days: number): number {
  if (weightKg <= 0 || days <= 0) {
    throw new Error('Weight and days must be more than 0');
  }
  const tabletsPerDay = Math.ceil(weightKg / 4);
  const packs = Math.ceil((tabletsPerDay * days) / 30);
  return packs * 20;
}

/**
 * Washing and brushing a ferret.
 * Nails cost 8 euros, but they are free together with a bath.
 */
export function ferretGroomingPrice(wants: { bath: boolean; brush: boolean; nails: boolean }): number {
  let price = 0;
  if (wants.bath) {
    price += 33;
  }
  if (wants.brush) {
    price += 22;
  }
  if (wants.nails && !wants.bath) {
    price += 8;
  }
  return price;
}

/**
 * A chip for a ferret, with the entry in the register.
 * An animal from a shelter gets the chip for half the price. The register always costs 5 euros.
 */
export function ferretChipPrice(fromShelter: boolean): number {
  const chip = 50;
  const register = 5;
  return (fromShelter ? chip / 2 : chip) + register;
}

/**
 * Movement therapy for a ferret, paid in blocks.
 * Every 7th session is free.
 */
export function ferretTherapyPrice(sessions: number): number {
  const free = Math.floor(sessions / 7);
  return (sessions - free) * 44;
}

/**
 * Travel papers for a ferret.
 * Papers that are needed in less than 3 days cost 21 euros more.
 */
export function ferretCertificatePrice(countries: string[], daysLeft: number): number {
  const papers = countries.length * 24;
  if (papers === 0) {
    return 0;
  }
  return daysLeft < 3 ? papers + 21 : papers;
}

/**
 * X-rays of a ferret.
 * The first picture costs 57 euros, each further one 30 euros.
 */
export function ferretXRayPrice(pictures: number): number {
  if (pictures < 1) {
    return 0;
  }
  return 57 + (pictures - 1) * 30;
}

/**
 * Special food for a ferret.
 * An order of 70 euros or more is delivered for free, otherwise the delivery costs 6 euros.
 */
export function ferretFoodPrice(bags: number): number {
  const food = bags * 23;
  const delivery = food >= 70 ? 0 : 6;
  return bags === 0 ? 0 : food + delivery;
}

// ---- Tortoise ----

/**
 * Checkup for a tortoise.
 * The first 15 minutes are in the base price. Every further 15 minutes, also started ones, cost 6 euros.
 */
export function tortoiseCheckupPrice(minutes: number): number {
  const base = 38;
  const included = 15;
  if (minutes <= included) {
    return base;
  }
  const blocks = Math.ceil((minutes - included) / 15);
  return base + blocks * 6;
}

/**
 * Vaccination for a tortoise.
 * From the third vaccine in one visit, each vaccine costs 5 euros less.
 */
export function tortoiseVaccinationPrice(vaccines: string[]): number {
  const full = 30;
  let total = 0;
  vaccines.forEach((vaccine, index) => {
    if (vaccine.trim() === '') {
      throw new Error('A vaccine needs a name');
    }
    total += index < 2 ? full : full - 5;
  });
  return total;
}

/**
 * Cleaning the teeth of a tortoise.
 * Each removed tooth costs 16 euros. The total is never more than 360 euros.
 */
export function tortoiseDentalPrice(removedTeeth: number): number {
  const cleaning = 89;
  const removing = removedTeeth * 16;
  const limit = 360;
  return Math.min(cleaning + removing, limit);
}

/**
 * A tortoise stays at the clinic.
 * A stay of 7 nights or more is 10 percent cheaper. Food is not part of that discount.
 */
export function tortoiseBoardingPrice(nights: number, foodPerNight: number): number {
  const room = nights * 30;
  const food = nights * foodPerNight;
  const factor = nights >= 7 ? 0.90 : 1;
  return Math.round(room * factor + food);
}

/**
 * Surgery for a tortoise.
 * A second vet costs 100 euros. An emergency makes the whole price 30 percent higher.
 */
export function tortoiseSurgeryPrice(options: { hours: number; secondVet: boolean; emergency: boolean }): number {
  let price = options.hours * 150;
  if (options.secondVet) {
    price += 100;
  }
  if (options.emergency) {
    price *= 1.30;
  }
  return Math.round(price);
}

/**
 * Lab tests for a tortoise.
 * The lab takes one fee of 13 euros per visit, not per sample. Without samples there is nothing to pay.
 */
export function tortoiseLabTestPrice(samples: { kind: 'blood' | 'urine' | 'skin' }[]): number {
  if (samples.length === 0) {
    return 0;
  }
  const prices = { blood: 33, urine: 25, skin: 29 };
  const tests = samples.reduce((sum, sample) => sum + prices[sample.kind], 0);
  return tests + 13;
}

/**
 * Cleaning and covering a wound of a tortoise.
 * A visit to check the same wound within 10 days costs 9 euros less.
 */
export function tortoiseWoundCarePrice(size: 'small' | 'large', daysSinceLastVisit?: number): number {
  const price = size === 'large' ? 64 : 43;
  const isCheck = daysSinceLastVisit !== undefined && daysSinceLastVisit <= 10;
  return isCheck ? price - 9 : price;
}

/**
 * A vet visits a tortoise at home.
 * The first 5 kilometers are free. From 20:00 on, the visit costs 18 euros more.
 */
export function tortoiseHomeVisitPrice(kilometers: number, startHour: number): number {
  const visit = 58;
  const paidKilometers = Math.max(0, kilometers - 5);
  const evening = startHour >= 20 ? 18 : 0;
  return visit + paidKilometers * 2 + evening;
}

/**
 * Medicine for a tortoise, counted in whole packs.
 * The dose depends on the weight, and a pack has 20 tablets.
 */
export function tortoiseMedicinePrice(weightKg: number, days: number): number {
  if (weightKg <= 0 || days <= 0) {
    throw new Error('Weight and days must be more than 0');
  }
  const tabletsPerDay = Math.ceil(weightKg / 6);
  const packs = Math.ceil((tabletsPerDay * days) / 20);
  return packs * 22;
}

/**
 * Washing and brushing a tortoise.
 * Nails cost 10 euros, but they are free together with a bath.
 */
export function tortoiseGroomingPrice(wants: { bath: boolean; brush: boolean; nails: boolean }): number {
  let price = 0;
  if (wants.bath) {
    price += 35;
  }
  if (wants.brush) {
    price += 24;
  }
  if (wants.nails && !wants.bath) {
    price += 10;
  }
  return price;
}

/**
 * A chip for a tortoise, with the entry in the register.
 * An animal from a shelter gets the chip for half the price. The register always costs 4 euros.
 */
export function tortoiseChipPrice(fromShelter: boolean): number {
  const chip = 54;
  const register = 4;
  return (fromShelter ? chip / 2 : chip) + register;
}

/**
 * Movement therapy for a tortoise, paid in blocks.
 * Every 6th session is free.
 */
export function tortoiseTherapyPrice(sessions: number): number {
  const free = Math.floor(sessions / 6);
  return (sessions - free) * 46;
}

/**
 * Travel papers for a tortoise.
 * Papers that are needed in less than 3 days cost 18 euros more.
 */
export function tortoiseCertificatePrice(countries: string[], daysLeft: number): number {
  const papers = countries.length * 26;
  if (papers === 0) {
    return 0;
  }
  return daysLeft < 3 ? papers + 18 : papers;
}

/**
 * X-rays of a tortoise.
 * The first picture costs 59 euros, each further one 32 euros.
 */
export function tortoiseXRayPrice(pictures: number): number {
  if (pictures < 1) {
    return 0;
  }
  return 59 + (pictures - 1) * 32;
}

/**
 * Special food for a tortoise.
 * An order of 50 euros or more is delivered for free, otherwise the delivery costs 6 euros.
 */
export function tortoiseFoodPrice(bags: number): number {
  const food = bags * 25;
  const delivery = food >= 50 ? 0 : 6;
  return bags === 0 ? 0 : food + delivery;
}

// ---- Pony ----

/**
 * Checkup for a pony.
 * The first 15 minutes are in the base price. Every further 15 minutes, also started ones, cost 8 euros.
 */
export function ponyCheckupPrice(minutes: number): number {
  const base = 40;
  const included = 15;
  if (minutes <= included) {
    return base;
  }
  const blocks = Math.ceil((minutes - included) / 15);
  return base + blocks * 8;
}

/**
 * Vaccination for a pony.
 * From the third vaccine in one visit, each vaccine costs 4 euros less.
 */
export function ponyVaccinationPrice(vaccines: string[]): number {
  const full = 32;
  let total = 0;
  vaccines.forEach((vaccine, index) => {
    if (vaccine.trim() === '') {
      throw new Error('A vaccine needs a name');
    }
    total += index < 2 ? full : full - 4;
  });
  return total;
}

/**
 * Cleaning the teeth of a pony.
 * Each removed tooth costs 11 euros. The total is never more than 380 euros.
 */
export function ponyDentalPrice(removedTeeth: number): number {
  const cleaning = 93;
  const removing = removedTeeth * 11;
  const limit = 380;
  return Math.min(cleaning + removing, limit);
}

/**
 * A pony stays at the clinic.
 * A stay of 7 nights or more is 20 percent cheaper. Food is not part of that discount.
 */
export function ponyBoardingPrice(nights: number, foodPerNight: number): number {
  const room = nights * 32;
  const food = nights * foodPerNight;
  const factor = nights >= 7 ? 0.80 : 1;
  return Math.round(room * factor + food);
}

/**
 * Surgery for a pony.
 * A second vet costs 106 euros. An emergency makes the whole price 20 percent higher.
 */
export function ponySurgeryPrice(options: { hours: number; secondVet: boolean; emergency: boolean }): number {
  let price = options.hours * 158;
  if (options.secondVet) {
    price += 106;
  }
  if (options.emergency) {
    price *= 1.20;
  }
  return Math.round(price);
}

/**
 * Lab tests for a pony.
 * The lab takes one fee of 9 euros per visit, not per sample. Without samples there is nothing to pay.
 */
export function ponyLabTestPrice(samples: { kind: 'blood' | 'urine' | 'skin' }[]): number {
  if (samples.length === 0) {
    return 0;
  }
  const prices = { blood: 35, urine: 27, skin: 31 };
  const tests = samples.reduce((sum, sample) => sum + prices[sample.kind], 0);
  return tests + 9;
}

/**
 * Cleaning and covering a wound of a pony.
 * A visit to check the same wound within 10 days costs 11 euros less.
 */
export function ponyWoundCarePrice(size: 'small' | 'large', daysSinceLastVisit?: number): number {
  const price = size === 'large' ? 66 : 45;
  const isCheck = daysSinceLastVisit !== undefined && daysSinceLastVisit <= 10;
  return isCheck ? price - 11 : price;
}

/**
 * A vet visits a pony at home.
 * The first 5 kilometers are free. From 20:00 on, the visit costs 15 euros more.
 */
export function ponyHomeVisitPrice(kilometers: number, startHour: number): number {
  const visit = 60;
  const paidKilometers = Math.max(0, kilometers - 5);
  const evening = startHour >= 20 ? 15 : 0;
  return visit + paidKilometers * 2 + evening;
}

/**
 * Medicine for a pony, counted in whole packs.
 * The dose depends on the weight, and a pack has 10 tablets.
 */
export function ponyMedicinePrice(weightKg: number, days: number): number {
  if (weightKg <= 0 || days <= 0) {
    throw new Error('Weight and days must be more than 0');
  }
  const tabletsPerDay = Math.ceil(weightKg / 4);
  const packs = Math.ceil((tabletsPerDay * days) / 10);
  return packs * 24;
}

/**
 * Washing and brushing a pony.
 * Nails cost 8 euros, but they are free together with a bath.
 */
export function ponyGroomingPrice(wants: { bath: boolean; brush: boolean; nails: boolean }): number {
  let price = 0;
  if (wants.bath) {
    price += 37;
  }
  if (wants.brush) {
    price += 26;
  }
  if (wants.nails && !wants.bath) {
    price += 8;
  }
  return price;
}

/**
 * A chip for a pony, with the entry in the register.
 * An animal from a shelter gets the chip for half the price. The register always costs 6 euros.
 */
export function ponyChipPrice(fromShelter: boolean): number {
  const chip = 58;
  const register = 6;
  return (fromShelter ? chip / 2 : chip) + register;
}

/**
 * Movement therapy for a pony, paid in blocks.
 * Every 5th session is free.
 */
export function ponyTherapyPrice(sessions: number): number {
  const free = Math.floor(sessions / 5);
  return (sessions - free) * 48;
}

/**
 * Travel papers for a pony.
 * Papers that are needed in less than 3 days cost 20 euros more.
 */
export function ponyCertificatePrice(countries: string[], daysLeft: number): number {
  const papers = countries.length * 28;
  if (papers === 0) {
    return 0;
  }
  return daysLeft < 3 ? papers + 20 : papers;
}

/**
 * X-rays of a pony.
 * The first picture costs 61 euros, each further one 34 euros.
 */
export function ponyXRayPrice(pictures: number): number {
  if (pictures < 1) {
    return 0;
  }
  return 61 + (pictures - 1) * 34;
}

/**
 * Special food for a pony.
 * An order of 70 euros or more is delivered for free, otherwise the delivery costs 6 euros.
 */
export function ponyFoodPrice(bags: number): number {
  const food = bags * 27;
  const delivery = food >= 70 ? 0 : 6;
  return bags === 0 ? 0 : food + delivery;
}

// ---- Goat ----

/**
 * Checkup for a goat.
 * The first 15 minutes are in the base price. Every further 15 minutes, also started ones, cost 10 euros.
 */
export function goatCheckupPrice(minutes: number): number {
  const base = 42;
  const included = 15;
  if (minutes <= included) {
    return base;
  }
  const blocks = Math.ceil((minutes - included) / 15);
  return base + blocks * 10;
}

/**
 * Vaccination for a goat.
 * From the third vaccine in one visit, each vaccine costs 3 euros less.
 */
export function goatVaccinationPrice(vaccines: string[]): number {
  const full = 34;
  let total = 0;
  vaccines.forEach((vaccine, index) => {
    if (vaccine.trim() === '') {
      throw new Error('A vaccine needs a name');
    }
    total += index < 2 ? full : full - 3;
  });
  return total;
}

/**
 * Cleaning the teeth of a goat.
 * Each removed tooth costs 13 euros. The total is never more than 400 euros.
 */
export function goatDentalPrice(removedTeeth: number): number {
  const cleaning = 97;
  const removing = removedTeeth * 13;
  const limit = 400;
  return Math.min(cleaning + removing, limit);
}

/**
 * A goat stays at the clinic.
 * A stay of 7 nights or more is 10 percent cheaper. Food is not part of that discount.
 */
export function goatBoardingPrice(nights: number, foodPerNight: number): number {
  const room = nights * 34;
  const food = nights * foodPerNight;
  const factor = nights >= 7 ? 0.90 : 1;
  return Math.round(room * factor + food);
}

/**
 * Surgery for a goat.
 * A second vet costs 112 euros. An emergency makes the whole price 40 percent higher.
 */
export function goatSurgeryPrice(options: { hours: number; secondVet: boolean; emergency: boolean }): number {
  let price = options.hours * 166;
  if (options.secondVet) {
    price += 112;
  }
  if (options.emergency) {
    price *= 1.40;
  }
  return Math.round(price);
}

/**
 * Lab tests for a goat.
 * The lab takes one fee of 11 euros per visit, not per sample. Without samples there is nothing to pay.
 */
export function goatLabTestPrice(samples: { kind: 'blood' | 'urine' | 'skin' }[]): number {
  if (samples.length === 0) {
    return 0;
  }
  const prices = { blood: 37, urine: 29, skin: 33 };
  const tests = samples.reduce((sum, sample) => sum + prices[sample.kind], 0);
  return tests + 11;
}

/**
 * Cleaning and covering a wound of a goat.
 * A visit to check the same wound within 10 days costs 9 euros less.
 */
export function goatWoundCarePrice(size: 'small' | 'large', daysSinceLastVisit?: number): number {
  const price = size === 'large' ? 68 : 47;
  const isCheck = daysSinceLastVisit !== undefined && daysSinceLastVisit <= 10;
  return isCheck ? price - 9 : price;
}

/**
 * A vet visits a goat at home.
 * The first 5 kilometers are free. From 20:00 on, the visit costs 17 euros more.
 */
export function goatHomeVisitPrice(kilometers: number, startHour: number): number {
  const visit = 62;
  const paidKilometers = Math.max(0, kilometers - 5);
  const evening = startHour >= 20 ? 17 : 0;
  return visit + paidKilometers * 2 + evening;
}

/**
 * Medicine for a goat, counted in whole packs.
 * The dose depends on the weight, and a pack has 30 tablets.
 */
export function goatMedicinePrice(weightKg: number, days: number): number {
  if (weightKg <= 0 || days <= 0) {
    throw new Error('Weight and days must be more than 0');
  }
  const tabletsPerDay = Math.ceil(weightKg / 6);
  const packs = Math.ceil((tabletsPerDay * days) / 30);
  return packs * 26;
}

/**
 * Washing and brushing a goat.
 * Nails cost 10 euros, but they are free together with a bath.
 */
export function goatGroomingPrice(wants: { bath: boolean; brush: boolean; nails: boolean }): number {
  let price = 0;
  if (wants.bath) {
    price += 39;
  }
  if (wants.brush) {
    price += 28;
  }
  if (wants.nails && !wants.bath) {
    price += 10;
  }
  return price;
}

/**
 * A chip for a goat, with the entry in the register.
 * An animal from a shelter gets the chip for half the price. The register always costs 5 euros.
 */
export function goatChipPrice(fromShelter: boolean): number {
  const chip = 62;
  const register = 5;
  return (fromShelter ? chip / 2 : chip) + register;
}

/**
 * Movement therapy for a goat, paid in blocks.
 * Every 7th session is free.
 */
export function goatTherapyPrice(sessions: number): number {
  const free = Math.floor(sessions / 7);
  return (sessions - free) * 50;
}

/**
 * Travel papers for a goat.
 * Papers that are needed in less than 3 days cost 22 euros more.
 */
export function goatCertificatePrice(countries: string[], daysLeft: number): number {
  const papers = countries.length * 30;
  if (papers === 0) {
    return 0;
  }
  return daysLeft < 3 ? papers + 22 : papers;
}

/**
 * X-rays of a goat.
 * The first picture costs 63 euros, each further one 36 euros.
 */
export function goatXRayPrice(pictures: number): number {
  if (pictures < 1) {
    return 0;
  }
  return 63 + (pictures - 1) * 36;
}

/**
 * Special food for a goat.
 * An order of 50 euros or more is delivered for free, otherwise the delivery costs 6 euros.
 */
export function goatFoodPrice(bags: number): number {
  const food = bags * 29;
  const delivery = food >= 50 ? 0 : 6;
  return bags === 0 ? 0 : food + delivery;
}

// ---- Hedgehog ----

/**
 * Checkup for a hedgehog.
 * The first 15 minutes are in the base price. Every further 15 minutes, also started ones, cost 7 euros.
 */
export function hedgehogCheckupPrice(minutes: number): number {
  const base = 44;
  const included = 15;
  if (minutes <= included) {
    return base;
  }
  const blocks = Math.ceil((minutes - included) / 15);
  return base + blocks * 7;
}

/**
 * Vaccination for a hedgehog.
 * From the third vaccine in one visit, each vaccine costs 5 euros less.
 */
export function hedgehogVaccinationPrice(vaccines: string[]): number {
  const full = 36;
  let total = 0;
  vaccines.forEach((vaccine, index) => {
    if (vaccine.trim() === '') {
      throw new Error('A vaccine needs a name');
    }
    total += index < 2 ? full : full - 5;
  });
  return total;
}

/**
 * Cleaning the teeth of a hedgehog.
 * Each removed tooth costs 15 euros. The total is never more than 420 euros.
 */
export function hedgehogDentalPrice(removedTeeth: number): number {
  const cleaning = 101;
  const removing = removedTeeth * 15;
  const limit = 420;
  return Math.min(cleaning + removing, limit);
}

/**
 * A hedgehog stays at the clinic.
 * A stay of 7 nights or more is 20 percent cheaper. Food is not part of that discount.
 */
export function hedgehogBoardingPrice(nights: number, foodPerNight: number): number {
  const room = nights * 36;
  const food = nights * foodPerNight;
  const factor = nights >= 7 ? 0.80 : 1;
  return Math.round(room * factor + food);
}

/**
 * Surgery for a hedgehog.
 * A second vet costs 118 euros. An emergency makes the whole price 30 percent higher.
 */
export function hedgehogSurgeryPrice(options: { hours: number; secondVet: boolean; emergency: boolean }): number {
  let price = options.hours * 174;
  if (options.secondVet) {
    price += 118;
  }
  if (options.emergency) {
    price *= 1.30;
  }
  return Math.round(price);
}

/**
 * Lab tests for a hedgehog.
 * The lab takes one fee of 13 euros per visit, not per sample. Without samples there is nothing to pay.
 */
export function hedgehogLabTestPrice(samples: { kind: 'blood' | 'urine' | 'skin' }[]): number {
  if (samples.length === 0) {
    return 0;
  }
  const prices = { blood: 39, urine: 31, skin: 35 };
  const tests = samples.reduce((sum, sample) => sum + prices[sample.kind], 0);
  return tests + 13;
}

/**
 * Cleaning and covering a wound of a hedgehog.
 * A visit to check the same wound within 10 days costs 11 euros less.
 */
export function hedgehogWoundCarePrice(size: 'small' | 'large', daysSinceLastVisit?: number): number {
  const price = size === 'large' ? 70 : 49;
  const isCheck = daysSinceLastVisit !== undefined && daysSinceLastVisit <= 10;
  return isCheck ? price - 11 : price;
}

/**
 * A vet visits a hedgehog at home.
 * The first 5 kilometers are free. From 20:00 on, the visit costs 19 euros more.
 */
export function hedgehogHomeVisitPrice(kilometers: number, startHour: number): number {
  const visit = 64;
  const paidKilometers = Math.max(0, kilometers - 5);
  const evening = startHour >= 20 ? 19 : 0;
  return visit + paidKilometers * 2 + evening;
}

/**
 * Medicine for a hedgehog, counted in whole packs.
 * The dose depends on the weight, and a pack has 20 tablets.
 */
export function hedgehogMedicinePrice(weightKg: number, days: number): number {
  if (weightKg <= 0 || days <= 0) {
    throw new Error('Weight and days must be more than 0');
  }
  const tabletsPerDay = Math.ceil(weightKg / 4);
  const packs = Math.ceil((tabletsPerDay * days) / 20);
  return packs * 28;
}

/**
 * Washing and brushing a hedgehog.
 * Nails cost 8 euros, but they are free together with a bath.
 */
export function hedgehogGroomingPrice(wants: { bath: boolean; brush: boolean; nails: boolean }): number {
  let price = 0;
  if (wants.bath) {
    price += 41;
  }
  if (wants.brush) {
    price += 30;
  }
  if (wants.nails && !wants.bath) {
    price += 8;
  }
  return price;
}

/**
 * A chip for a hedgehog, with the entry in the register.
 * An animal from a shelter gets the chip for half the price. The register always costs 4 euros.
 */
export function hedgehogChipPrice(fromShelter: boolean): number {
  const chip = 66;
  const register = 4;
  return (fromShelter ? chip / 2 : chip) + register;
}

/**
 * Movement therapy for a hedgehog, paid in blocks.
 * Every 6th session is free.
 */
export function hedgehogTherapyPrice(sessions: number): number {
  const free = Math.floor(sessions / 6);
  return (sessions - free) * 52;
}

/**
 * Travel papers for a hedgehog.
 * Papers that are needed in less than 3 days cost 19 euros more.
 */
export function hedgehogCertificatePrice(countries: string[], daysLeft: number): number {
  const papers = countries.length * 32;
  if (papers === 0) {
    return 0;
  }
  return daysLeft < 3 ? papers + 19 : papers;
}

/**
 * X-rays of a hedgehog.
 * The first picture costs 65 euros, each further one 38 euros.
 */
export function hedgehogXRayPrice(pictures: number): number {
  if (pictures < 1) {
    return 0;
  }
  return 65 + (pictures - 1) * 38;
}

/**
 * Special food for a hedgehog.
 * An order of 70 euros or more is delivered for free, otherwise the delivery costs 6 euros.
 */
export function hedgehogFoodPrice(bags: number): number {
  const food = bags * 31;
  const delivery = food >= 70 ? 0 : 6;
  return bags === 0 ? 0 : food + delivery;
}

// ---- Sheep ----

/**
 * Checkup for a sheep.
 * The first 15 minutes are in the base price. Every further 15 minutes, also started ones, cost 9 euros.
 */
export function sheepCheckupPrice(minutes: number): number {
  const base = 46;
  const included = 15;
  if (minutes <= included) {
    return base;
  }
  const blocks = Math.ceil((minutes - included) / 15);
  return base + blocks * 9;
}

/**
 * Vaccination for a sheep.
 * From the third vaccine in one visit, each vaccine costs 4 euros less.
 */
export function sheepVaccinationPrice(vaccines: string[]): number {
  const full = 38;
  let total = 0;
  vaccines.forEach((vaccine, index) => {
    if (vaccine.trim() === '') {
      throw new Error('A vaccine needs a name');
    }
    total += index < 2 ? full : full - 4;
  });
  return total;
}

/**
 * Cleaning the teeth of a sheep.
 * Each removed tooth costs 17 euros. The total is never more than 440 euros.
 */
export function sheepDentalPrice(removedTeeth: number): number {
  const cleaning = 105;
  const removing = removedTeeth * 17;
  const limit = 440;
  return Math.min(cleaning + removing, limit);
}

/**
 * A sheep stays at the clinic.
 * A stay of 7 nights or more is 10 percent cheaper. Food is not part of that discount.
 */
export function sheepBoardingPrice(nights: number, foodPerNight: number): number {
  const room = nights * 38;
  const food = nights * foodPerNight;
  const factor = nights >= 7 ? 0.90 : 1;
  return Math.round(room * factor + food);
}

/**
 * Surgery for a sheep.
 * A second vet costs 124 euros. An emergency makes the whole price 20 percent higher.
 */
export function sheepSurgeryPrice(options: { hours: number; secondVet: boolean; emergency: boolean }): number {
  let price = options.hours * 182;
  if (options.secondVet) {
    price += 124;
  }
  if (options.emergency) {
    price *= 1.20;
  }
  return Math.round(price);
}

/**
 * Lab tests for a sheep.
 * The lab takes one fee of 9 euros per visit, not per sample. Without samples there is nothing to pay.
 */
export function sheepLabTestPrice(samples: { kind: 'blood' | 'urine' | 'skin' }[]): number {
  if (samples.length === 0) {
    return 0;
  }
  const prices = { blood: 41, urine: 33, skin: 37 };
  const tests = samples.reduce((sum, sample) => sum + prices[sample.kind], 0);
  return tests + 9;
}

/**
 * Cleaning and covering a wound of a sheep.
 * A visit to check the same wound within 10 days costs 9 euros less.
 */
export function sheepWoundCarePrice(size: 'small' | 'large', daysSinceLastVisit?: number): number {
  const price = size === 'large' ? 72 : 51;
  const isCheck = daysSinceLastVisit !== undefined && daysSinceLastVisit <= 10;
  return isCheck ? price - 9 : price;
}

/**
 * A vet visits a sheep at home.
 * The first 5 kilometers are free. From 20:00 on, the visit costs 16 euros more.
 */
export function sheepHomeVisitPrice(kilometers: number, startHour: number): number {
  const visit = 66;
  const paidKilometers = Math.max(0, kilometers - 5);
  const evening = startHour >= 20 ? 16 : 0;
  return visit + paidKilometers * 2 + evening;
}

/**
 * Medicine for a sheep, counted in whole packs.
 * The dose depends on the weight, and a pack has 10 tablets.
 */
export function sheepMedicinePrice(weightKg: number, days: number): number {
  if (weightKg <= 0 || days <= 0) {
    throw new Error('Weight and days must be more than 0');
  }
  const tabletsPerDay = Math.ceil(weightKg / 6);
  const packs = Math.ceil((tabletsPerDay * days) / 10);
  return packs * 30;
}

/**
 * Washing and brushing a sheep.
 * Nails cost 10 euros, but they are free together with a bath.
 */
export function sheepGroomingPrice(wants: { bath: boolean; brush: boolean; nails: boolean }): number {
  let price = 0;
  if (wants.bath) {
    price += 43;
  }
  if (wants.brush) {
    price += 32;
  }
  if (wants.nails && !wants.bath) {
    price += 10;
  }
  return price;
}

/**
 * A chip for a sheep, with the entry in the register.
 * An animal from a shelter gets the chip for half the price. The register always costs 6 euros.
 */
export function sheepChipPrice(fromShelter: boolean): number {
  const chip = 70;
  const register = 6;
  return (fromShelter ? chip / 2 : chip) + register;
}

/**
 * Movement therapy for a sheep, paid in blocks.
 * Every 5th session is free.
 */
export function sheepTherapyPrice(sessions: number): number {
  const free = Math.floor(sessions / 5);
  return (sessions - free) * 54;
}

/**
 * Travel papers for a sheep.
 * Papers that are needed in less than 3 days cost 21 euros more.
 */
export function sheepCertificatePrice(countries: string[], daysLeft: number): number {
  const papers = countries.length * 34;
  if (papers === 0) {
    return 0;
  }
  return daysLeft < 3 ? papers + 21 : papers;
}

/**
 * X-rays of a sheep.
 * The first picture costs 67 euros, each further one 40 euros.
 */
export function sheepXRayPrice(pictures: number): number {
  if (pictures < 1) {
    return 0;
  }
  return 67 + (pictures - 1) * 40;
}

/**
 * Special food for a sheep.
 * An order of 50 euros or more is delivered for free, otherwise the delivery costs 6 euros.
 */
export function sheepFoodPrice(bags: number): number {
  const food = bags * 33;
  const delivery = food >= 50 ? 0 : 6;
  return bags === 0 ? 0 : food + delivery;
}

// ---- Gecko ----

/**
 * Checkup for a gecko.
 * The first 15 minutes are in the base price. Every further 15 minutes, also started ones, cost 6 euros.
 */
export function geckoCheckupPrice(minutes: number): number {
  const base = 48;
  const included = 15;
  if (minutes <= included) {
    return base;
  }
  const blocks = Math.ceil((minutes - included) / 15);
  return base + blocks * 6;
}

/**
 * Vaccination for a gecko.
 * From the third vaccine in one visit, each vaccine costs 3 euros less.
 */
export function geckoVaccinationPrice(vaccines: string[]): number {
  const full = 40;
  let total = 0;
  vaccines.forEach((vaccine, index) => {
    if (vaccine.trim() === '') {
      throw new Error('A vaccine needs a name');
    }
    total += index < 2 ? full : full - 3;
  });
  return total;
}

/**
 * Cleaning the teeth of a gecko.
 * Each removed tooth costs 12 euros. The total is never more than 460 euros.
 */
export function geckoDentalPrice(removedTeeth: number): number {
  const cleaning = 109;
  const removing = removedTeeth * 12;
  const limit = 460;
  return Math.min(cleaning + removing, limit);
}

/**
 * A gecko stays at the clinic.
 * A stay of 7 nights or more is 20 percent cheaper. Food is not part of that discount.
 */
export function geckoBoardingPrice(nights: number, foodPerNight: number): number {
  const room = nights * 40;
  const food = nights * foodPerNight;
  const factor = nights >= 7 ? 0.80 : 1;
  return Math.round(room * factor + food);
}

/**
 * Surgery for a gecko.
 * A second vet costs 130 euros. An emergency makes the whole price 40 percent higher.
 */
export function geckoSurgeryPrice(options: { hours: number; secondVet: boolean; emergency: boolean }): number {
  let price = options.hours * 190;
  if (options.secondVet) {
    price += 130;
  }
  if (options.emergency) {
    price *= 1.40;
  }
  return Math.round(price);
}

/**
 * Lab tests for a gecko.
 * The lab takes one fee of 11 euros per visit, not per sample. Without samples there is nothing to pay.
 */
export function geckoLabTestPrice(samples: { kind: 'blood' | 'urine' | 'skin' }[]): number {
  if (samples.length === 0) {
    return 0;
  }
  const prices = { blood: 43, urine: 35, skin: 39 };
  const tests = samples.reduce((sum, sample) => sum + prices[sample.kind], 0);
  return tests + 11;
}

/**
 * Cleaning and covering a wound of a gecko.
 * A visit to check the same wound within 10 days costs 11 euros less.
 */
export function geckoWoundCarePrice(size: 'small' | 'large', daysSinceLastVisit?: number): number {
  const price = size === 'large' ? 74 : 53;
  const isCheck = daysSinceLastVisit !== undefined && daysSinceLastVisit <= 10;
  return isCheck ? price - 11 : price;
}

/**
 * A vet visits a gecko at home.
 * The first 5 kilometers are free. From 20:00 on, the visit costs 18 euros more.
 */
export function geckoHomeVisitPrice(kilometers: number, startHour: number): number {
  const visit = 68;
  const paidKilometers = Math.max(0, kilometers - 5);
  const evening = startHour >= 20 ? 18 : 0;
  return visit + paidKilometers * 2 + evening;
}

/**
 * Medicine for a gecko, counted in whole packs.
 * The dose depends on the weight, and a pack has 30 tablets.
 */
export function geckoMedicinePrice(weightKg: number, days: number): number {
  if (weightKg <= 0 || days <= 0) {
    throw new Error('Weight and days must be more than 0');
  }
  const tabletsPerDay = Math.ceil(weightKg / 4);
  const packs = Math.ceil((tabletsPerDay * days) / 30);
  return packs * 32;
}

/**
 * Washing and brushing a gecko.
 * Nails cost 8 euros, but they are free together with a bath.
 */
export function geckoGroomingPrice(wants: { bath: boolean; brush: boolean; nails: boolean }): number {
  let price = 0;
  if (wants.bath) {
    price += 45;
  }
  if (wants.brush) {
    price += 34;
  }
  if (wants.nails && !wants.bath) {
    price += 8;
  }
  return price;
}

/**
 * A chip for a gecko, with the entry in the register.
 * An animal from a shelter gets the chip for half the price. The register always costs 5 euros.
 */
export function geckoChipPrice(fromShelter: boolean): number {
  const chip = 74;
  const register = 5;
  return (fromShelter ? chip / 2 : chip) + register;
}

/**
 * Movement therapy for a gecko, paid in blocks.
 * Every 7th session is free.
 */
export function geckoTherapyPrice(sessions: number): number {
  const free = Math.floor(sessions / 7);
  return (sessions - free) * 56;
}

/**
 * Travel papers for a gecko.
 * Papers that are needed in less than 3 days cost 18 euros more.
 */
export function geckoCertificatePrice(countries: string[], daysLeft: number): number {
  const papers = countries.length * 36;
  if (papers === 0) {
    return 0;
  }
  return daysLeft < 3 ? papers + 18 : papers;
}

/**
 * X-rays of a gecko.
 * The first picture costs 69 euros, each further one 42 euros.
 */
export function geckoXRayPrice(pictures: number): number {
  if (pictures < 1) {
    return 0;
  }
  return 69 + (pictures - 1) * 42;
}

/**
 * Special food for a gecko.
 * An order of 70 euros or more is delivered for free, otherwise the delivery costs 6 euros.
 */
export function geckoFoodPrice(bags: number): number {
  const food = bags * 35;
  const delivery = food >= 70 ? 0 : 6;
  return bags === 0 ? 0 : food + delivery;
}

// ---- Budgie ----

/**
 * Checkup for a budgie.
 * The first 15 minutes are in the base price. Every further 15 minutes, also started ones, cost 8 euros.
 */
export function budgieCheckupPrice(minutes: number): number {
  const base = 50;
  const included = 15;
  if (minutes <= included) {
    return base;
  }
  const blocks = Math.ceil((minutes - included) / 15);
  return base + blocks * 8;
}

/**
 * Vaccination for a budgie.
 * From the third vaccine in one visit, each vaccine costs 5 euros less.
 */
export function budgieVaccinationPrice(vaccines: string[]): number {
  const full = 42;
  let total = 0;
  vaccines.forEach((vaccine, index) => {
    if (vaccine.trim() === '') {
      throw new Error('A vaccine needs a name');
    }
    total += index < 2 ? full : full - 5;
  });
  return total;
}

/**
 * Cleaning the teeth of a budgie.
 * Each removed tooth costs 14 euros. The total is never more than 480 euros.
 */
export function budgieDentalPrice(removedTeeth: number): number {
  const cleaning = 113;
  const removing = removedTeeth * 14;
  const limit = 480;
  return Math.min(cleaning + removing, limit);
}

/**
 * A budgie stays at the clinic.
 * A stay of 7 nights or more is 10 percent cheaper. Food is not part of that discount.
 */
export function budgieBoardingPrice(nights: number, foodPerNight: number): number {
  const room = nights * 42;
  const food = nights * foodPerNight;
  const factor = nights >= 7 ? 0.90 : 1;
  return Math.round(room * factor + food);
}

/**
 * Surgery for a budgie.
 * A second vet costs 136 euros. An emergency makes the whole price 30 percent higher.
 */
export function budgieSurgeryPrice(options: { hours: number; secondVet: boolean; emergency: boolean }): number {
  let price = options.hours * 198;
  if (options.secondVet) {
    price += 136;
  }
  if (options.emergency) {
    price *= 1.30;
  }
  return Math.round(price);
}

/**
 * Lab tests for a budgie.
 * The lab takes one fee of 13 euros per visit, not per sample. Without samples there is nothing to pay.
 */
export function budgieLabTestPrice(samples: { kind: 'blood' | 'urine' | 'skin' }[]): number {
  if (samples.length === 0) {
    return 0;
  }
  const prices = { blood: 45, urine: 37, skin: 41 };
  const tests = samples.reduce((sum, sample) => sum + prices[sample.kind], 0);
  return tests + 13;
}

/**
 * Cleaning and covering a wound of a budgie.
 * A visit to check the same wound within 10 days costs 9 euros less.
 */
export function budgieWoundCarePrice(size: 'small' | 'large', daysSinceLastVisit?: number): number {
  const price = size === 'large' ? 76 : 55;
  const isCheck = daysSinceLastVisit !== undefined && daysSinceLastVisit <= 10;
  return isCheck ? price - 9 : price;
}

/**
 * A vet visits a budgie at home.
 * The first 5 kilometers are free. From 20:00 on, the visit costs 15 euros more.
 */
export function budgieHomeVisitPrice(kilometers: number, startHour: number): number {
  const visit = 70;
  const paidKilometers = Math.max(0, kilometers - 5);
  const evening = startHour >= 20 ? 15 : 0;
  return visit + paidKilometers * 2 + evening;
}

/**
 * Medicine for a budgie, counted in whole packs.
 * The dose depends on the weight, and a pack has 20 tablets.
 */
export function budgieMedicinePrice(weightKg: number, days: number): number {
  if (weightKg <= 0 || days <= 0) {
    throw new Error('Weight and days must be more than 0');
  }
  const tabletsPerDay = Math.ceil(weightKg / 6);
  const packs = Math.ceil((tabletsPerDay * days) / 20);
  return packs * 34;
}

/**
 * Washing and brushing a budgie.
 * Nails cost 10 euros, but they are free together with a bath.
 */
export function budgieGroomingPrice(wants: { bath: boolean; brush: boolean; nails: boolean }): number {
  let price = 0;
  if (wants.bath) {
    price += 47;
  }
  if (wants.brush) {
    price += 36;
  }
  if (wants.nails && !wants.bath) {
    price += 10;
  }
  return price;
}

/**
 * A chip for a budgie, with the entry in the register.
 * An animal from a shelter gets the chip for half the price. The register always costs 4 euros.
 */
export function budgieChipPrice(fromShelter: boolean): number {
  const chip = 78;
  const register = 4;
  return (fromShelter ? chip / 2 : chip) + register;
}

/**
 * Movement therapy for a budgie, paid in blocks.
 * Every 6th session is free.
 */
export function budgieTherapyPrice(sessions: number): number {
  const free = Math.floor(sessions / 6);
  return (sessions - free) * 58;
}

/**
 * Travel papers for a budgie.
 * Papers that are needed in less than 3 days cost 20 euros more.
 */
export function budgieCertificatePrice(countries: string[], daysLeft: number): number {
  const papers = countries.length * 38;
  if (papers === 0) {
    return 0;
  }
  return daysLeft < 3 ? papers + 20 : papers;
}

/**
 * X-rays of a budgie.
 * The first picture costs 71 euros, each further one 44 euros.
 */
export function budgieXRayPrice(pictures: number): number {
  if (pictures < 1) {
    return 0;
  }
  return 71 + (pictures - 1) * 44;
}

/**
 * Special food for a budgie.
 * An order of 50 euros or more is delivered for free, otherwise the delivery costs 6 euros.
 */
export function budgieFoodPrice(bags: number): number {
  const food = bags * 37;
  const delivery = food >= 50 ? 0 : 6;
  return bags === 0 ? 0 : food + delivery;
}

// ---- Chicken ----

/**
 * Checkup for a chicken.
 * The first 15 minutes are in the base price. Every further 15 minutes, also started ones, cost 10 euros.
 */
export function chickenCheckupPrice(minutes: number): number {
  const base = 52;
  const included = 15;
  if (minutes <= included) {
    return base;
  }
  const blocks = Math.ceil((minutes - included) / 15);
  return base + blocks * 10;
}

/**
 * Vaccination for a chicken.
 * From the third vaccine in one visit, each vaccine costs 4 euros less.
 */
export function chickenVaccinationPrice(vaccines: string[]): number {
  const full = 44;
  let total = 0;
  vaccines.forEach((vaccine, index) => {
    if (vaccine.trim() === '') {
      throw new Error('A vaccine needs a name');
    }
    total += index < 2 ? full : full - 4;
  });
  return total;
}

/**
 * Cleaning the teeth of a chicken.
 * Each removed tooth costs 16 euros. The total is never more than 500 euros.
 */
export function chickenDentalPrice(removedTeeth: number): number {
  const cleaning = 117;
  const removing = removedTeeth * 16;
  const limit = 500;
  return Math.min(cleaning + removing, limit);
}

/**
 * A chicken stays at the clinic.
 * A stay of 7 nights or more is 20 percent cheaper. Food is not part of that discount.
 */
export function chickenBoardingPrice(nights: number, foodPerNight: number): number {
  const room = nights * 44;
  const food = nights * foodPerNight;
  const factor = nights >= 7 ? 0.80 : 1;
  return Math.round(room * factor + food);
}

/**
 * Surgery for a chicken.
 * A second vet costs 142 euros. An emergency makes the whole price 20 percent higher.
 */
export function chickenSurgeryPrice(options: { hours: number; secondVet: boolean; emergency: boolean }): number {
  let price = options.hours * 206;
  if (options.secondVet) {
    price += 142;
  }
  if (options.emergency) {
    price *= 1.20;
  }
  return Math.round(price);
}

/**
 * Lab tests for a chicken.
 * The lab takes one fee of 9 euros per visit, not per sample. Without samples there is nothing to pay.
 */
export function chickenLabTestPrice(samples: { kind: 'blood' | 'urine' | 'skin' }[]): number {
  if (samples.length === 0) {
    return 0;
  }
  const prices = { blood: 47, urine: 39, skin: 43 };
  const tests = samples.reduce((sum, sample) => sum + prices[sample.kind], 0);
  return tests + 9;
}

/**
 * Cleaning and covering a wound of a chicken.
 * A visit to check the same wound within 10 days costs 11 euros less.
 */
export function chickenWoundCarePrice(size: 'small' | 'large', daysSinceLastVisit?: number): number {
  const price = size === 'large' ? 78 : 57;
  const isCheck = daysSinceLastVisit !== undefined && daysSinceLastVisit <= 10;
  return isCheck ? price - 11 : price;
}

/**
 * A vet visits a chicken at home.
 * The first 5 kilometers are free. From 20:00 on, the visit costs 17 euros more.
 */
export function chickenHomeVisitPrice(kilometers: number, startHour: number): number {
  const visit = 72;
  const paidKilometers = Math.max(0, kilometers - 5);
  const evening = startHour >= 20 ? 17 : 0;
  return visit + paidKilometers * 2 + evening;
}

/**
 * Medicine for a chicken, counted in whole packs.
 * The dose depends on the weight, and a pack has 10 tablets.
 */
export function chickenMedicinePrice(weightKg: number, days: number): number {
  if (weightKg <= 0 || days <= 0) {
    throw new Error('Weight and days must be more than 0');
  }
  const tabletsPerDay = Math.ceil(weightKg / 4);
  const packs = Math.ceil((tabletsPerDay * days) / 10);
  return packs * 36;
}

/**
 * Washing and brushing a chicken.
 * Nails cost 8 euros, but they are free together with a bath.
 */
export function chickenGroomingPrice(wants: { bath: boolean; brush: boolean; nails: boolean }): number {
  let price = 0;
  if (wants.bath) {
    price += 49;
  }
  if (wants.brush) {
    price += 38;
  }
  if (wants.nails && !wants.bath) {
    price += 8;
  }
  return price;
}

/**
 * A chip for a chicken, with the entry in the register.
 * An animal from a shelter gets the chip for half the price. The register always costs 6 euros.
 */
export function chickenChipPrice(fromShelter: boolean): number {
  const chip = 82;
  const register = 6;
  return (fromShelter ? chip / 2 : chip) + register;
}

/**
 * Movement therapy for a chicken, paid in blocks.
 * Every 5th session is free.
 */
export function chickenTherapyPrice(sessions: number): number {
  const free = Math.floor(sessions / 5);
  return (sessions - free) * 60;
}

/**
 * Travel papers for a chicken.
 * Papers that are needed in less than 3 days cost 22 euros more.
 */
export function chickenCertificatePrice(countries: string[], daysLeft: number): number {
  const papers = countries.length * 40;
  if (papers === 0) {
    return 0;
  }
  return daysLeft < 3 ? papers + 22 : papers;
}

/**
 * X-rays of a chicken.
 * The first picture costs 73 euros, each further one 46 euros.
 */
export function chickenXRayPrice(pictures: number): number {
  if (pictures < 1) {
    return 0;
  }
  return 73 + (pictures - 1) * 46;
}

/**
 * Special food for a chicken.
 * An order of 70 euros or more is delivered for free, otherwise the delivery costs 6 euros.
 */
export function chickenFoodPrice(bags: number): number {
  const food = bags * 39;
  const delivery = food >= 70 ? 0 : 6;
  return bags === 0 ? 0 : food + delivery;
}

// ---- Donkey ----

/**
 * Checkup for a donkey.
 * The first 15 minutes are in the base price. Every further 15 minutes, also started ones, cost 7 euros.
 */
export function donkeyCheckupPrice(minutes: number): number {
  const base = 54;
  const included = 15;
  if (minutes <= included) {
    return base;
  }
  const blocks = Math.ceil((minutes - included) / 15);
  return base + blocks * 7;
}

/**
 * Vaccination for a donkey.
 * From the third vaccine in one visit, each vaccine costs 3 euros less.
 */
export function donkeyVaccinationPrice(vaccines: string[]): number {
  const full = 46;
  let total = 0;
  vaccines.forEach((vaccine, index) => {
    if (vaccine.trim() === '') {
      throw new Error('A vaccine needs a name');
    }
    total += index < 2 ? full : full - 3;
  });
  return total;
}

/**
 * Cleaning the teeth of a donkey.
 * Each removed tooth costs 11 euros. The total is never more than 520 euros.
 */
export function donkeyDentalPrice(removedTeeth: number): number {
  const cleaning = 121;
  const removing = removedTeeth * 11;
  const limit = 520;
  return Math.min(cleaning + removing, limit);
}

/**
 * A donkey stays at the clinic.
 * A stay of 7 nights or more is 10 percent cheaper. Food is not part of that discount.
 */
export function donkeyBoardingPrice(nights: number, foodPerNight: number): number {
  const room = nights * 46;
  const food = nights * foodPerNight;
  const factor = nights >= 7 ? 0.90 : 1;
  return Math.round(room * factor + food);
}

/**
 * Surgery for a donkey.
 * A second vet costs 148 euros. An emergency makes the whole price 40 percent higher.
 */
export function donkeySurgeryPrice(options: { hours: number; secondVet: boolean; emergency: boolean }): number {
  let price = options.hours * 214;
  if (options.secondVet) {
    price += 148;
  }
  if (options.emergency) {
    price *= 1.40;
  }
  return Math.round(price);
}

/**
 * Lab tests for a donkey.
 * The lab takes one fee of 11 euros per visit, not per sample. Without samples there is nothing to pay.
 */
export function donkeyLabTestPrice(samples: { kind: 'blood' | 'urine' | 'skin' }[]): number {
  if (samples.length === 0) {
    return 0;
  }
  const prices = { blood: 49, urine: 41, skin: 45 };
  const tests = samples.reduce((sum, sample) => sum + prices[sample.kind], 0);
  return tests + 11;
}

/**
 * Cleaning and covering a wound of a donkey.
 * A visit to check the same wound within 10 days costs 9 euros less.
 */
export function donkeyWoundCarePrice(size: 'small' | 'large', daysSinceLastVisit?: number): number {
  const price = size === 'large' ? 80 : 59;
  const isCheck = daysSinceLastVisit !== undefined && daysSinceLastVisit <= 10;
  return isCheck ? price - 9 : price;
}

/**
 * A vet visits a donkey at home.
 * The first 5 kilometers are free. From 20:00 on, the visit costs 19 euros more.
 */
export function donkeyHomeVisitPrice(kilometers: number, startHour: number): number {
  const visit = 74;
  const paidKilometers = Math.max(0, kilometers - 5);
  const evening = startHour >= 20 ? 19 : 0;
  return visit + paidKilometers * 2 + evening;
}

/**
 * Medicine for a donkey, counted in whole packs.
 * The dose depends on the weight, and a pack has 30 tablets.
 */
export function donkeyMedicinePrice(weightKg: number, days: number): number {
  if (weightKg <= 0 || days <= 0) {
    throw new Error('Weight and days must be more than 0');
  }
  const tabletsPerDay = Math.ceil(weightKg / 6);
  const packs = Math.ceil((tabletsPerDay * days) / 30);
  return packs * 38;
}

/**
 * Washing and brushing a donkey.
 * Nails cost 10 euros, but they are free together with a bath.
 */
export function donkeyGroomingPrice(wants: { bath: boolean; brush: boolean; nails: boolean }): number {
  let price = 0;
  if (wants.bath) {
    price += 51;
  }
  if (wants.brush) {
    price += 40;
  }
  if (wants.nails && !wants.bath) {
    price += 10;
  }
  return price;
}

/**
 * A chip for a donkey, with the entry in the register.
 * An animal from a shelter gets the chip for half the price. The register always costs 5 euros.
 */
export function donkeyChipPrice(fromShelter: boolean): number {
  const chip = 86;
  const register = 5;
  return (fromShelter ? chip / 2 : chip) + register;
}

/**
 * Movement therapy for a donkey, paid in blocks.
 * Every 7th session is free.
 */
export function donkeyTherapyPrice(sessions: number): number {
  const free = Math.floor(sessions / 7);
  return (sessions - free) * 62;
}

/**
 * Travel papers for a donkey.
 * Papers that are needed in less than 3 days cost 19 euros more.
 */
export function donkeyCertificatePrice(countries: string[], daysLeft: number): number {
  const papers = countries.length * 42;
  if (papers === 0) {
    return 0;
  }
  return daysLeft < 3 ? papers + 19 : papers;
}

/**
 * X-rays of a donkey.
 * The first picture costs 75 euros, each further one 48 euros.
 */
export function donkeyXRayPrice(pictures: number): number {
  if (pictures < 1) {
    return 0;
  }
  return 75 + (pictures - 1) * 48;
}

/**
 * Special food for a donkey.
 * An order of 50 euros or more is delivered for free, otherwise the delivery costs 6 euros.
 */
export function donkeyFoodPrice(bags: number): number {
  const food = bags * 41;
  const delivery = food >= 50 ? 0 : 6;
  return bags === 0 ? 0 : food + delivery;
}

// ---- Mouse ----

/**
 * Checkup for a mouse.
 * The first 15 minutes are in the base price. Every further 15 minutes, also started ones, cost 9 euros.
 */
export function mouseCheckupPrice(minutes: number): number {
  const base = 56;
  const included = 15;
  if (minutes <= included) {
    return base;
  }
  const blocks = Math.ceil((minutes - included) / 15);
  return base + blocks * 9;
}

/**
 * Vaccination for a mouse.
 * From the third vaccine in one visit, each vaccine costs 5 euros less.
 */
export function mouseVaccinationPrice(vaccines: string[]): number {
  const full = 48;
  let total = 0;
  vaccines.forEach((vaccine, index) => {
    if (vaccine.trim() === '') {
      throw new Error('A vaccine needs a name');
    }
    total += index < 2 ? full : full - 5;
  });
  return total;
}

/**
 * Cleaning the teeth of a mouse.
 * Each removed tooth costs 13 euros. The total is never more than 540 euros.
 */
export function mouseDentalPrice(removedTeeth: number): number {
  const cleaning = 125;
  const removing = removedTeeth * 13;
  const limit = 540;
  return Math.min(cleaning + removing, limit);
}

/**
 * A mouse stays at the clinic.
 * A stay of 7 nights or more is 20 percent cheaper. Food is not part of that discount.
 */
export function mouseBoardingPrice(nights: number, foodPerNight: number): number {
  const room = nights * 48;
  const food = nights * foodPerNight;
  const factor = nights >= 7 ? 0.80 : 1;
  return Math.round(room * factor + food);
}

/**
 * Surgery for a mouse.
 * A second vet costs 154 euros. An emergency makes the whole price 30 percent higher.
 */
export function mouseSurgeryPrice(options: { hours: number; secondVet: boolean; emergency: boolean }): number {
  let price = options.hours * 222;
  if (options.secondVet) {
    price += 154;
  }
  if (options.emergency) {
    price *= 1.30;
  }
  return Math.round(price);
}

/**
 * Lab tests for a mouse.
 * The lab takes one fee of 13 euros per visit, not per sample. Without samples there is nothing to pay.
 */
export function mouseLabTestPrice(samples: { kind: 'blood' | 'urine' | 'skin' }[]): number {
  if (samples.length === 0) {
    return 0;
  }
  const prices = { blood: 51, urine: 43, skin: 47 };
  const tests = samples.reduce((sum, sample) => sum + prices[sample.kind], 0);
  return tests + 13;
}

/**
 * Cleaning and covering a wound of a mouse.
 * A visit to check the same wound within 10 days costs 11 euros less.
 */
export function mouseWoundCarePrice(size: 'small' | 'large', daysSinceLastVisit?: number): number {
  const price = size === 'large' ? 82 : 61;
  const isCheck = daysSinceLastVisit !== undefined && daysSinceLastVisit <= 10;
  return isCheck ? price - 11 : price;
}

/**
 * A vet visits a mouse at home.
 * The first 5 kilometers are free. From 20:00 on, the visit costs 16 euros more.
 */
export function mouseHomeVisitPrice(kilometers: number, startHour: number): number {
  const visit = 76;
  const paidKilometers = Math.max(0, kilometers - 5);
  const evening = startHour >= 20 ? 16 : 0;
  return visit + paidKilometers * 2 + evening;
}

/**
 * Medicine for a mouse, counted in whole packs.
 * The dose depends on the weight, and a pack has 20 tablets.
 */
export function mouseMedicinePrice(weightKg: number, days: number): number {
  if (weightKg <= 0 || days <= 0) {
    throw new Error('Weight and days must be more than 0');
  }
  const tabletsPerDay = Math.ceil(weightKg / 4);
  const packs = Math.ceil((tabletsPerDay * days) / 20);
  return packs * 40;
}

/**
 * Washing and brushing a mouse.
 * Nails cost 8 euros, but they are free together with a bath.
 */
export function mouseGroomingPrice(wants: { bath: boolean; brush: boolean; nails: boolean }): number {
  let price = 0;
  if (wants.bath) {
    price += 53;
  }
  if (wants.brush) {
    price += 42;
  }
  if (wants.nails && !wants.bath) {
    price += 8;
  }
  return price;
}

/**
 * A chip for a mouse, with the entry in the register.
 * An animal from a shelter gets the chip for half the price. The register always costs 4 euros.
 */
export function mouseChipPrice(fromShelter: boolean): number {
  const chip = 90;
  const register = 4;
  return (fromShelter ? chip / 2 : chip) + register;
}

/**
 * Movement therapy for a mouse, paid in blocks.
 * Every 6th session is free.
 */
export function mouseTherapyPrice(sessions: number): number {
  const free = Math.floor(sessions / 6);
  return (sessions - free) * 64;
}

/**
 * Travel papers for a mouse.
 * Papers that are needed in less than 3 days cost 21 euros more.
 */
export function mouseCertificatePrice(countries: string[], daysLeft: number): number {
  const papers = countries.length * 44;
  if (papers === 0) {
    return 0;
  }
  return daysLeft < 3 ? papers + 21 : papers;
}

/**
 * X-rays of a mouse.
 * The first picture costs 77 euros, each further one 50 euros.
 */
export function mouseXRayPrice(pictures: number): number {
  if (pictures < 1) {
    return 0;
  }
  return 77 + (pictures - 1) * 50;
}

/**
 * Special food for a mouse.
 * An order of 70 euros or more is delivered for free, otherwise the delivery costs 6 euros.
 */
export function mouseFoodPrice(bags: number): number {
  const food = bags * 43;
  const delivery = food >= 70 ? 0 : 6;
  return bags === 0 ? 0 : food + delivery;
}

// ---- Parrot ----

/**
 * Checkup for a parrot.
 * The first 15 minutes are in the base price. Every further 15 minutes, also started ones, cost 6 euros.
 */
export function parrotCheckupPrice(minutes: number): number {
  const base = 58;
  const included = 15;
  if (minutes <= included) {
    return base;
  }
  const blocks = Math.ceil((minutes - included) / 15);
  return base + blocks * 6;
}

/**
 * Vaccination for a parrot.
 * From the third vaccine in one visit, each vaccine costs 4 euros less.
 */
export function parrotVaccinationPrice(vaccines: string[]): number {
  const full = 50;
  let total = 0;
  vaccines.forEach((vaccine, index) => {
    if (vaccine.trim() === '') {
      throw new Error('A vaccine needs a name');
    }
    total += index < 2 ? full : full - 4;
  });
  return total;
}

/**
 * Cleaning the teeth of a parrot.
 * Each removed tooth costs 15 euros. The total is never more than 560 euros.
 */
export function parrotDentalPrice(removedTeeth: number): number {
  const cleaning = 129;
  const removing = removedTeeth * 15;
  const limit = 560;
  return Math.min(cleaning + removing, limit);
}

/**
 * A parrot stays at the clinic.
 * A stay of 7 nights or more is 10 percent cheaper. Food is not part of that discount.
 */
export function parrotBoardingPrice(nights: number, foodPerNight: number): number {
  const room = nights * 50;
  const food = nights * foodPerNight;
  const factor = nights >= 7 ? 0.90 : 1;
  return Math.round(room * factor + food);
}

/**
 * Surgery for a parrot.
 * A second vet costs 160 euros. An emergency makes the whole price 20 percent higher.
 */
export function parrotSurgeryPrice(options: { hours: number; secondVet: boolean; emergency: boolean }): number {
  let price = options.hours * 230;
  if (options.secondVet) {
    price += 160;
  }
  if (options.emergency) {
    price *= 1.20;
  }
  return Math.round(price);
}

/**
 * Lab tests for a parrot.
 * The lab takes one fee of 9 euros per visit, not per sample. Without samples there is nothing to pay.
 */
export function parrotLabTestPrice(samples: { kind: 'blood' | 'urine' | 'skin' }[]): number {
  if (samples.length === 0) {
    return 0;
  }
  const prices = { blood: 53, urine: 45, skin: 49 };
  const tests = samples.reduce((sum, sample) => sum + prices[sample.kind], 0);
  return tests + 9;
}

/**
 * Cleaning and covering a wound of a parrot.
 * A visit to check the same wound within 10 days costs 9 euros less.
 */
export function parrotWoundCarePrice(size: 'small' | 'large', daysSinceLastVisit?: number): number {
  const price = size === 'large' ? 84 : 63;
  const isCheck = daysSinceLastVisit !== undefined && daysSinceLastVisit <= 10;
  return isCheck ? price + 9 : price;
}

/**
 * A vet visits a parrot at home.
 * The first 5 kilometers are free. From 20:00 on, the visit costs 18 euros more.
 */
export function parrotHomeVisitPrice(kilometers: number, startHour: number): number {
  const visit = 78;
  const paidKilometers = Math.max(0, kilometers - 5);
  const evening = startHour >= 20 ? 18 : 0;
  return visit + paidKilometers * 2 + evening;
}

/**
 * Medicine for a parrot, counted in whole packs.
 * The dose depends on the weight, and a pack has 10 tablets.
 */
export function parrotMedicinePrice(weightKg: number, days: number): number {
  if (weightKg <= 0 || days <= 0) {
    throw new Error('Weight and days must be more than 0');
  }
  const tabletsPerDay = Math.ceil(weightKg / 6);
  const packs = Math.ceil((tabletsPerDay * days) / 10);
  return packs * 42;
}

/**
 * Washing and brushing a parrot.
 * Nails cost 10 euros, but they are free together with a bath.
 */
export function parrotGroomingPrice(wants: { bath: boolean; brush: boolean; nails: boolean }): number {
  let price = 0;
  if (wants.bath) {
    price += 55;
  }
  if (wants.brush) {
    price += 44;
  }
  if (wants.nails && !wants.bath) {
    price += 10;
  }
  return price;
}

/**
 * A chip for a parrot, with the entry in the register.
 * An animal from a shelter gets the chip for half the price. The register always costs 6 euros.
 */
export function parrotChipPrice(fromShelter: boolean): number {
  const chip = 94;
  const register = 6;
  return (fromShelter ? chip / 2 : chip) + register;
}

/**
 * Movement therapy for a parrot, paid in blocks.
 * Every 5th session is free.
 */
export function parrotTherapyPrice(sessions: number): number {
  const free = Math.floor(sessions / 5);
  return (sessions - free) * 66;
}

/**
 * Travel papers for a parrot.
 * Papers that are needed in less than 3 days cost 18 euros more.
 */
export function parrotCertificatePrice(countries: string[], daysLeft: number): number {
  const papers = countries.length * 46;
  if (papers === 0) {
    return 0;
  }
  return daysLeft < 3 ? papers + 18 : papers;
}

/**
 * X-rays of a parrot.
 * The first picture costs 79 euros, each further one 52 euros.
 */
export function parrotXRayPrice(pictures: number): number {
  if (pictures < 1) {
    return 0;
  }
  return 79 + (pictures - 1) * 52;
}

/**
 * Special food for a parrot.
 * An order of 50 euros or more is delivered for free, otherwise the delivery costs 6 euros.
 */
export function parrotFoodPrice(bags: number): number {
  const food = bags * 45;
  const delivery = food >= 50 ? 0 : 6;
  return bags === 0 ? 0 : food + delivery;
}
