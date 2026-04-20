
import { createContext, useState, useContext,useEffect } from "react"

const AppContext = createContext()

export function AppProvider({ children }) {

  const [subjects, setSubjects] = useState(() => {
  const stored = localStorage.getItem("subjects")
  return stored ? JSON.parse(stored) : []
})

const [topics, setTopics] = useState(() => {
  const stored = localStorage.getItem("topics")
  return stored ? JSON.parse(stored) : []
})

const [tasks, setTasks] = useState(() => {
  const stored = localStorage.getItem("tasks")
  return stored ? JSON.parse(stored) : []
})

useEffect(() => {
  localStorage.setItem("subjects", JSON.stringify(subjects))
}, [subjects])

useEffect(() => {
  localStorage.setItem("topics", JSON.stringify(topics))
}, [topics])

useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tasks))
}, [tasks])

  return (
    <AppContext.Provider
      value={{
        subjects,
        setSubjects,
        topics,
        setTopics,
        tasks,
        setTasks
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

// custom hook
export function useAppContext() {
  return useContext(AppContext)
}