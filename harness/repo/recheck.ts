import { PriorityQueue } from './priority-queue.ts';

// The heap hands out the lowest number first, so the
// priority is the grant count, negated: most first.
const queue = new PriorityQueue<string>();
const add = (user: string, grants: number) =>
  queue.enqueue(user, -grants);

add('vera', 3);
add('eric', 40);
add('anna', 250);
add('vic', 3);

console.log(queue.dequeue());
// anna's access changed; tom, her delegate, joins.
add('tom', 120);
while (!queue.isEmpty()) console.log(queue.dequeue());
