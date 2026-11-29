import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// eslint-disable-next-line react-refresh/only-export-components
const DATA = [
  { id: "todo-0", name: "OSS 과제 제출", category: "과제", date: "2026-12-04", completed: true },
  { id: "todo-1", name: "중간 퀴즈 준비", category: "퀴즈", date: "2026-12-08", completed: false },
  { id: "todo-2", name: "기말고사 공부", category: "시험", date: "2026-12-15", completed: false },
];


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App tasks={DATA} />
  </React.StrictMode>,
)
