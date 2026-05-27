class HashTable {
  constructor(size) {
    this.data = new Array(size);
  }

  // Time complexity: O(k) — k = key length (treated as O(1) if key length is constant)
  #hash(key) {
    let hash = 0;
    for (let i = 0; i < key.length; i++) {
      hash = (hash + key.charCodeAt(i) * i) % this.data.length;
    }

    return hash;
  }

  // Time complexity: O(1) average (assuming constant key length)
  set(key, value) {
    const address = this.#hash(key);

    if (!Array.isArray(this.data[address])) {
      this.data[address] = [];
    }

    this.data[address].push([key, value]);
  }

  // Time complexity: O(1) average, O(n) worst case (all keys collide in one bucket)
  get(key) {
    const address = this.#hash(key);
    return this.data[address].filter(value => value[0] === key)[0][1];
  }

  // Time complexity: O(m + n) — m buckets walked, n total entries touched once
  keys() {
    const keys = [];
    for (let i = 0; i < this.data.length; i++) {
      if (this.data[i]) {
        for (let j = 0; j < this.data[i].length; j++) {
          keys.push(this.data[i][j][0]);
        }
      }
    }

    return keys;
  }
}

const myHashTable = new HashTable(50);

myHashTable.set('grapes', 10_000);
myHashTable.set('apples', 11_000);
myHashTable.set('oranges', 12_000);
myHashTable.set('grapes2', 13_000);
console.log(myHashTable);
console.log(myHashTable.get('grapes'));
console.log(myHashTable.get('grapes2'));
console.log(myHashTable.get('apples'));
console.log(myHashTable.keys());
