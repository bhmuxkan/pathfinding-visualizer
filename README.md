# 🧭 Pathfinding Visualizer – Interactive Algorithm Playground 
 
![React](https://img.shields.io/badge/Built%20with-React-61DAFB?logo=react&logoColor=white)
![Parcel](https://img.shields.io/badge/Bundler-Parcel-E96195?logo=parcel&logoColor=white)
![Algorithms](https://img.shields.io/badge/Algorithms-Dijkstra%20%7C%20A*%20%7C%20BFS%20%7C%20DFS-purple)
![UI](https://img.shields.io/badge/UI-Clean%20%26%20Responsive-ff69b4)
![License: MIT](https://img.shields.io/badge/License-MIT-green)
![Status](https://img.shields.io/badge/Status-Complete-brightgreen)
![Built with ❤️](https://img.shields.io/badge/Built%20with-%E2%9D%A4-red)
 
A simple and interactive tool to explore how pathfinding algorithms work. Built with React and Parcel, it lets you visualize popular algorithms like Dijkstra, A*, BFS, and DFS on a responsive, customizable grid.
You can draw walls, drag start/end nodes, watch each algorithm search in real-time, and compare their results side by side.
 
*Click. Drag. Visualize. Done.*
 
---
 
## 📸 Screenshots
 
### Dijkstra
 
![Dijkstra on a maze](screenshots/dijkstra.png)
 
### A*
 
![A* on a maze](screenshots/astar.png)
 
### BFS
 
![BFS on a maze](screenshots/bfs.png)
 
### DFS
 
![DFS on a maze](screenshots/dfs.png)
 
---

## ✨ What You Can Do

- Visualize **Dijkstra**, **A\***, **BFS**, and **DFS** algorithms  
- Click or drag to **draw and erase walls** on the grid  
- **Drag** start and end nodes to reposition them  
- **Switch algorithms** with one-click tabs  
- **Learn** how each one works: data structure, time complexity and real-world uses  
- **Compare** cells visited and path length for all four on the same maze  
- Enjoy a **clean, responsive UI** on desktop and mobile

> Dijkstra, A\* and BFS find the shortest path on this grid. DFS finds a path, but not always the shortest.

---

## 💻 Tech Stack

**Language:**  
&nbsp;&nbsp;&nbsp;&nbsp;JavaScript (ES6+)

**Framework & Bundler:**  
&nbsp;&nbsp;&nbsp;&nbsp;• React — component-based UI  
&nbsp;&nbsp;&nbsp;&nbsp;• Parcel — blazing fast bundler

**Core Logic:**  
&nbsp;&nbsp;&nbsp;&nbsp;• Custom implementations of Dijkstra, A*, BFS, and DFS  
&nbsp;&nbsp;&nbsp;&nbsp;• A* tie-breaking that favours cells closer to the goal  
&nbsp;&nbsp;&nbsp;&nbsp;• Grid utilities for pathfinding logic

**Interface & Styling:**  
&nbsp;&nbsp;&nbsp;&nbsp;• Responsive layout with HTML & CSS  
&nbsp;&nbsp;&nbsp;&nbsp;• Clean UI built using React components

---

## 📂 Project Structure

```bash
pathfinding-visualizer/
├── dist/                 # Production build (created by npm run build)
├── public/               # Static assets
├── src/
│   ├── algorithms/       # Algorithms and their explanations
│   ├── components/       # React components
│   ├── utils/            # Grid logic 
│   ├── App.jsx           # Main App component
│   ├── index.jsx         # Entry point
│   └── index.css         # Styling
├── package.json
├── .gitignore
├── README.md
```

---

## ⚙️ How to Run

1. Clone the repository
```bash
git clone https://github.com/bhmuxkan/pathfinding-visualizer.git
cd pathfinding-visualizer
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm start
```

4. Open in browser
```bash
http://localhost:1234
```

5. Build for production (Parcel outputs to `dist/`)
```bash
npm run build
```

---

## 📬 Connect With Me

If you love to build something, or just want to say hi — I’d love to connect. 

- LinkedIn – [Muskan](https://www.linkedin.com/in/bhmuxkan)

---
