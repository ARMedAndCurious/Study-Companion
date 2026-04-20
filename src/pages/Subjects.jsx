import { useState } from "react"
import { useAppContext } from "../Context/AppContext"

export default function Subjects() {
  const { subjects, setSubjects, topics, setTopics, setTasks } = useAppContext()

  const [subjectName, setSubjectName] = useState("")
  const [topicName, setTopicName] = useState("")
  const [selectedSubjectId, setSelectedSubjectId] = useState(null)

  // add subject
  function addSubject() {
    if (!subjectName) return

    const newSubject = {
      id: crypto.randomUUID() ,
      name: subjectName
    }

    setSubjects(prev => [...prev, newSubject])
    setSubjectName("")
  }

  // add topic
  function addTopic() {
    if (!topicName || !selectedSubjectId) return

    const newTopic = {
      id: crypto.randomUUID() ,
      name: topicName,
      subjectId: selectedSubjectId
    }

    setTopics(prev => [...prev, newTopic])
    setTopicName("")
  }

  function deleteSubject(subjectId) {
  // remove subject
  setSubjects(prev => prev.filter(s => s.id !== subjectId))

  // find related topics
  const relatedTopics = topics.filter(t => t.subjectId === subjectId)

  const topicIds = relatedTopics.map(t => t.id)

  // remove topics
  setTopics(prev => prev.filter(t => t.subjectId !== subjectId))

  // remove tasks linked to those topics
  setTasks(prev => prev.filter(task => !topicIds.includes(task.topicId)))
}

  function deleteTopic(topicId) {
  setTopics(prev => prev.filter(t => t.id !== topicId))

  // also delete related tasks
  setTasks(prev => prev.filter(task => task.topicId !== topicId))
}

  return (
    <div className="card">
      <h2 className="page-title">Subjects & Topics</h2>

      {/* Add Subject */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <h3 className="section-title">Add Subject</h3>
        <div className="input-group">
          <input
            className="input-field"
            value={subjectName}
            onChange={(e) => setSubjectName(e.target.value)}
            placeholder="Enter subject"
          />
          <button className="btn" onClick={addSubject}>Add Subject</button>
        </div>
      </div>

      {/* Add Topic */}
      <div className="card" style={{ marginBottom: '32px' }}>
        <h3 className="section-title">Add Topic</h3>
        <div className="input-group">
          <select className="input-field" onChange={(e) => setSelectedSubjectId(e.target.value)}>
            <option value="">Select Subject</option>
            {subjects.map(sub => (
              <option key={sub.id} value={sub.id}>
                {sub.name}
              </option>
            ))}
          </select>

          <input
            className="input-field"
            value={topicName}
            onChange={(e) => setTopicName(e.target.value)}
            placeholder="Enter topic"
          />
          <button className="btn" onClick={addTopic}>Add Topic</button>
        </div>
      </div>

      <hr className="divider" />

      {/* Display Subjects + Topics */}
      <h3 className="section-title">Your Curriculum</h3>
      <div className="card-grid">
        {subjects.map(sub => (
          <div className="item-card" key={sub.id}>
            <div className="item-card-header">
              <h3 className="item-card-title">{sub.name}</h3>
              <button className="btn btn-sm btn-danger" onClick={() => deleteSubject(sub.id)}>
                Delete Subject
              </button>
            </div>

            <ul className="item-list">
              {topics
                .filter(topic => topic.subjectId === sub.id)
                .map(topic => (
                  <li className="list-item" key={topic.id}>
                    <span style={{ fontWeight: 500 }}>{topic.name}</span>
                    <button className="btn btn-sm btn-danger" onClick={() => deleteTopic(topic.id)}>
                      Delete
                    </button>
                  </li>
                ))}
              {topics.filter(topic => topic.subjectId === sub.id).length === 0 && (
                <p style={{ color: 'var(--text-secondary)', fontStyle: 'italic', fontSize: '0.9rem', padding: '12px' }}>No topics added yet.</p>
              )}
            </ul>
          </div>
        ))}
        {subjects.length === 0 && (
          <p style={{ color: 'var(--text-secondary)' }}>You don't have any subjects yet.</p>
        )}
      </div>
    </div>
  )
}