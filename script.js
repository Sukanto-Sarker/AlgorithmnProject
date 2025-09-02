// Build Graph from input
function buildGraph(connections) {
  const graph = {};
  connections.forEach(conn => {
    const [a, b] = conn.split("-");
    if (!graph[a]) graph[a] = [];
    if (!graph[b]) graph[b] = [];
    graph[a].push(b);
    graph[b].push(a); // undirected graph
  });
  return graph;
}

// BFS Shortest Path
function bfs(graph, start, target) {
  let queue = [[start]];
  let visited = new Set();

  while (queue.length > 0) {
    let path = queue.shift();
    let node = path[path.length - 1];

    if (node === target) return path;

    if (!visited.has(node)) {
      visited.add(node);
      for (let neighbor of (graph[node] || [])) {
        let newPath = [...path, neighbor];
        queue.push(newPath);
      }
    }
  }
  return null;
}

// DFS Explore All
function dfs(graph, start, visited = new Set(), result = []) {
  visited.add(start);
  result.push(start);
  for (let neighbor of (graph[start] || [])) {
    if (!visited.has(neighbor)) {
      dfs(graph, neighbor, visited, result);
    }
  }
  return result;
}

// Run BFS
function runBFS() {
  const connections = document.getElementById("connections").value.split(",").map(s => s.trim());
  const source = document.getElementById("source").value.trim();
  const target = document.getElementById("target").value.trim();

  const graph = buildGraph(connections);
  const path = bfs(graph, source, target);

  document.getElementById("output").innerText =
    path ? `Shortest Path (BFS): ${path.join(" -> ")}` : "No path found!";
}

// Run DFS
function runDFS() {
  const connections = document.getElementById("connections").value.split(",").map(s => s.trim());
  const source = document.getElementById("source").value.trim();

  const graph = buildGraph(connections);
  const explored = dfs(graph, source);

  document.getElementById("output").innerText =
    `DFS Exploration from ${source}: ${explored.join(" -> ")}`;
}
