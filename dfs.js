const graph = {
  a: ['b', 'a'],
  b: ['e'],
  c: ['f', 'd'],
  d: ['e'],
  f: ['e'],
  e: ['g']
}

function dfs(graph, start) {
  let visited = new Set()
  let stack = [start];

  visited.add(start);

  while (stack.length > 0) {
    let node = stack.pop()

    let neighbors = graph[node]

    for (let neighbor of neighbors) {
      if (!visited.has(neighbor)) {
          stack.push(neighbor)
          visited.add(neighbor)
      }
    }
  }
  return false;
}

console.log("First Tests: ")
dfs(3);
