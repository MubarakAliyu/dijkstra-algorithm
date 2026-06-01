// Dijkstra's Algorithm Implementation

function dijkstra(graph, start) {
  const distances = {};
  const visited = {};

  // Initialize distances
  for (let vertex in graph) {
    distances[vertex] = Infinity;
  }

  distances[start] = 0;

  while (true) {
    let closestVertex = null;
    let shortestDistance = Infinity;

    // Find the unvisited vertex with the shortest distance
    for (let vertex in distances) {
      if (
        !visited[vertex] &&
        distances[vertex] < shortestDistance
      ) {
        shortestDistance = distances[vertex];
        closestVertex = vertex;
      }
    }

    // No reachable unvisited vertices left
    if (closestVertex === null) {
      break;
    }

    visited[closestVertex] = true;

    // Update neighboring distances
    for (let neighbor in graph[closestVertex]) {
      const weight = graph[closestVertex][neighbor];
      const newDistance =
        distances[closestVertex] + weight;

      if (newDistance < distances[neighbor]) {
        distances[neighbor] = newDistance;
      }
    }
  }

  return distances;
}

// Sample Graph
const graph = {
  A: { B: 4, C: 2 },

  B: { A: 4, C: 5, D: 10 },

  C: { A: 2, B: 5, D: 3 },

  D: { B: 10, C: 3 }
};

// Run Algorithm
const result = dijkstra(graph, "A");

console.log("Shortest Distances:");
console.log(result);