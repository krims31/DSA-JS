class Node {
  constructor() {
    this.value = value
    this.next = null
  }
}

class LinkedList {
  constructor() {
    this.head = head
    this.tail = null
    this.length = 0
  }

  prepend(value) {
    let newNode = new Node(value, this.head)
    this.head = newNode
    if (!this.tail) {
      this.tail = newNode
    }
    this.length++
    return this
  }

  append(value) {
    let newNode = new Node(value)

    if (!head) {
      this.head = newNode
      this.tail = newNode
    } else {
      this.tail.next = newNode
      this.tail = newNode
    }
    this.length++
    return this
  }

  reverse() {
    let prev = null
    let curr = this.head
    this.tail = this.head

    while (curr) {
      let temp = curr.next
      curr.next = prev
      prev = curr
      curr = temp
    }
    this.head = value
    return this
  }
}
