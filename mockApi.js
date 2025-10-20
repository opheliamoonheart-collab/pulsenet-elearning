/* Simple in-browser mock API backed by localStorage */
const STORAGE_KEY = 'pulsenet_mock_db'

function readDb() {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (raw) return JSON.parse(raw)
  const db = {
    users: [{ id: 1, name: 'alice', role: 'student' }, { id: 2, name: 'lecturer', role: 'lecturer' }],
    courses: [
      { id: 'c1', title: 'Intro to Biology', materials: ['Lecture 1.pdf', 'Lecture 2.pdf'], assignments: [{ id: 'a1', title: 'Assignment 1', due: '2025-11-01' }]},
      { id: 'c2', title: 'Research Methods', materials: ['Syllabus.pdf'], assignments: [{ id: 'a2', title: 'Essay', due: '2025-12-01' }]}
    ],
    submissions: [],
    messages: [{ id: 1, from: 'lecturer', text: 'Welcome to the course!', ts: Date.now() }]
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db))
  return db
}

function writeDb(db) { localStorage.setItem(STORAGE_KEY, JSON.stringify(db)) }

const api = {
  async login(username) {
    const db = readDb()
    let user = db.users.find(u => u.name === username)
    if (!user) {
      user = { id: Date.now(), name: username, role: 'student' }
      db.users.push(user); writeDb(db)
    }
    localStorage.setItem('user', JSON.stringify(user))
    return user
  },
  async fetchCourses() {
    const db = readDb()
    await new Promise(r => setTimeout(r, 120))
    return db.courses
  },
  async fetchCourse(id) {
    const db = readDb()
    return db.courses.find(c => c.id === id)
  },
  async submitAssignment(courseId, payload) {
    const db = readDb()
    const sub = { id: 's' + Date.now(), courseId, ...payload, ts: Date.now() }
    db.submissions.push(sub)
    writeDb(db)
    return { ok: true, submission: sub }
  },
  async fetchMessages() {
    const db = readDb()
    return db.messages
  },
  async postMessage(msg) {
    const db = readDb()
    const m = { id: Date.now(), ...msg, ts: Date.now() }
    db.messages.push(m)
    writeDb(db)
    return m
  },
  async fetchResearchProjects() {
    return [{ id: 'r1', title: 'Microbiome Study', lead: 'Dr. X', summary: 'Study gut microbes...' }]
  }
}

export default api
