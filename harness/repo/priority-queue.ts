export class PriorityQueue<T> {
  // A binary min-heap in an array: the parent of
  // index i is at (i - 1) >> 1, its children at
  // 2i + 1 and 2i + 2.
  private heap: [T, number][] = [];

  isEmpty(): boolean {
    return this.heap.length === 0;
  }

  enqueue(item: T, priority: number): void {
    this.heap.push([item, priority]);
    let i = this.heap.length - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (!this.less(i, parent)) break;
      this.swap(i, parent);
      i = parent;
    }
  }

  dequeue(): T | undefined {
    const top = this.heap[0];
    const last = this.heap.pop();
    if (top === undefined || last === undefined) {
      return undefined;
    }
    if (this.heap.length > 0) {
      this.heap[0] = last;
      this.siftDown(0);
    }
    return top[0];
  }

  private siftDown(i: number): void {
    const length = this.heap.length;
    for (;;) {
      const left = 2 * i + 1;
      const right = left + 1;
      let smallest = i;
      if (left < length && this.less(left, smallest)) {
        smallest = left;
      }
      if (right < length && this.less(right, smallest)) {
        smallest = right;
      }
      if (smallest === i) return;
      this.swap(i, smallest);
      i = smallest;
    }
  }

  private less(a: number, b: number): boolean {
    return this.heap[a][1] < this.heap[b][1];
  }

  private swap(a: number, b: number): void {
    const item = this.heap[a];
    this.heap[a] = this.heap[b];
    this.heap[b] = item;
  }
}
