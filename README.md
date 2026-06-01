# Implementing Dijkstra's Algorithm in JavaScript

## Overview

This project implements Dijkstra's Algorithm in JavaScript to find the shortest paths from a starting vertex to all other vertices in a weighted graph.

Dijkstra's Algorithm is a popular graph algorithm used in navigation systems, routing protocols, network optimization, and many real-world shortest-path problems.

---

## Problem Statement

Given a weighted graph represented as an object, find the shortest distance from a selected starting vertex to every other vertex.

Example graph:

```javascript
const graph = {
  A: { B: 4, C: 2 },
  B: { A: 4, C: 5, D: 10 },
  C: { A: 2, B: 5, D: 3 },
  D: { B: 10, C: 3 }
};
```

Starting vertex:

```javascript
"A"
```

Expected output:

```javascript
{
  A: 0,
  B: 4,
  C: 2,
  D: 5
}
```

---

## Algorithm Used

Dijkstra's Algorithm

### Steps

1. Assign all vertices a distance of Infinity.
2. Set the starting vertex distance to 0.
3. Select the unvisited vertex with the smallest distance.
4. Update distances to its neighbors.
5. Mark the vertex as visited.
6. Repeat until all vertices are visited.

---

## Time Complexity

```text
O(V²)
```

Where:

* V = Number of Vertices

---

## How to Run

Open a terminal and execute:

```bash
node dijkstra.js
```

---

## Sample Output

```javascript
Shortest Distances:

{
  A: 0,
  B: 4,
  C: 2,
  D: 5
}
```

---

## Applications

* GPS Navigation Systems
* Network Routing
* Transportation Planning
* Social Network Analysis
* Logistics Optimization

---

## Author

Aliyu Mubarak
