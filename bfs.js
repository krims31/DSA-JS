const graph = {
  a: ['b', 'c'],
  b: ['e'],
  c: ['d', 'f'],
  d: ['e'],
  e: ['g'],
  f: ['e'],
  g: [],
}

function bfs(graph, start, end) {
  let visited = new Set()
  let queue = [start]
  visited.add(start);


  while (queue.length > 0) {
    let node = queue.shift()

    let neighbors = graph[node]

    for (let neighbor of neighbors) {
      if (neighbor === end) {
          return true;
      }
      if (!visited.has(neighbor)) {
        queue.push(neighbor)
        visited.add(neighbor)
      }
    }
  }
    return false
}

console.log(bfs(graph, 'a', 'c'));
