class CustomArray {
  constructor() {
    this.length = 0;
    this.data = {};
  }

  // O(1)
  get(index) {
    return this.data[index];
  }

  // O(1)
  push(item) {
    this.data[this.length] = item;
    this.length++;

    return this.length;
  }

  // O(1)
  pop() {
    const lastElement = this.data[this.length - 1];
    delete this.data[this.length - 1];
    this.length--;

    return lastElement;
  }

  // O(n)
  delete(index) {
    for (let i = index; i < this.length; i++) {
      this.data[i] = this.data[i + 1];
    }
    delete this.data[this.length - 1];
    this.length--;

    return this.data;
  }
}

const myCustomArrayInstance = new CustomArray();
myCustomArrayInstance.push('a');
myCustomArrayInstance.push('b');
console.log('push', myCustomArrayInstance);
myCustomArrayInstance.pop();
console.log('pop', myCustomArrayInstance);
myCustomArrayInstance.push('c');
myCustomArrayInstance.push('d');
myCustomArrayInstance.push('e');
console.log('after many pushes', myCustomArrayInstance); // data: { '0': 'a', '1': 'c', '2': 'd', '3': 'e' }
myCustomArrayInstance.delete(1);
console.log('after delete', myCustomArrayInstance); // data: { '0': 'a', '1': 'd', '2': 'e' }
