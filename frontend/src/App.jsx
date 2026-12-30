
import { useState } from 'react'
import './App.css'

function App() {

  const [page, setPage] = useState('login')
  const [role, setRole] = useState('Student')

  const [name, setName] = useState('')
  const [studentId, setStudentId] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  function handleSignup(e) {
    e.preventDefault()

    if (password !== confirmPassword) {
      alert('Passwords do not match')
      return
    }

    alert('Signup successful! Please login.')

    setPage('login')
  }

  function handleLogin(e) {
    e.preventDefault()

    if (role === 'Student') {
      setPage('studentDashboard')
    } else {
      setPage('adminDashboard')
    }
  }

  function handleLogout() {
    setPage('login')
    setEmail('')
    setPassword('')
  }

  // Submit Grievance Function
  function handleGrievanceSubmit(e) {
    e.preventDefault()

    alert('Grievance submitted successfully!')

    setPage('studentDashboard')
  }
    // Grievance Details Page
  if (page === 'grievanceDetails') {
    return (
      <div className="student-layout">

        <aside className="student-sidebar">
          <h2>Student Portal</h2>

          <button onClick={() => setPage('studentDashboard')}>
            Home
          </button>

          <button onClick={() => setPage('submitGrievance')}>
            Submit Grievance
          </button>

          <button onClick={() => setPage('myGrievances')}>
            My Grievances
          </button>

          <button onClick={handleLogout}>
            Logout
          </button>
        </aside>

        <main className="student-content">

          <h1>Grievance Details</h1>
          <p>View your complaint details and admin response.</p>

          <div className="recent-box">

            <h2>Complaint Information</h2>

            <p><strong>Complaint ID:</strong> GRV001</p>
            <p><strong>Student ID:</strong> STU001</p>
            <p><strong>Category:</strong> Infrastructure</p>
            <p><strong>Subject:</strong> Classroom Facilities</p>
            <p><strong>Date:</strong> 30-12-2026</p>

            <h3>Description</h3>
            <p>
              The classroom fans are not working properly.
              Please take necessary action.
            </p>

            <h3>Status</h3>
            <span className="pending-status">Pending</span>

            <hr />

            <h2>Admin Reply</h2>
            <p>No reply received yet.</p>

            <button onClick={() => setPage('myGrievances')}>
              Back to My Grievances
            </button>

          </div>

        </main>

      </div>
    )
  }

  // My Grievances Page
  if (page === 'myGrievances') {
    return (
      <div className="student-layout">

        <aside className="student-sidebar">
          <h2>Student Portal</h2>

          <button onClick={() => setPage('studentDashboard')}>
            Home
          </button>

          <button onClick={() => setPage('submitGrievance')}>
            Submit Grievance
          </button>

          <button onClick={() => setPage('myGrievances')}>
            My Grievances
          </button>

          <button onClick={handleLogout}>
            Logout
          </button>
        </aside>

        <main className="student-content">

          <h1>My Grievances</h1>
          <p>View your submitted complaints and their status.</p>

          <div className="recent-box">

            <h2>Grievance History</h2>

            <table className="grievance-table">
              <thead>
                <tr>
                  <th>Complaint ID</th>
                  <th>Subject</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>GRV001</td>
                  <td>Classroom Facilities</td>
                  <td>30-12-2026</td>
                  <td>
                    <span className="pending-status">
                      Pending
                    </span>
                  </td>
                  <td>
                    <button onClick={() => setPage('grievanceDetails')}>
                      View
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>

          </div>

        </main>
      </div>
    )
  }

  // Submit Grievance Page
  if (page === 'submitGrievance') {
    return (
      <div className="student-layout">

        <aside className="student-sidebar">
          <h2>Student Portal</h2>

          <button onClick={() => setPage('studentDashboard')}>
            Home
          </button>

          <button onClick={() => setPage('submitGrievance')}>
            Submit Grievance
          </button>

          <button onClick={() => setPage('myGrievances')}>
            My Grievances
          </button>

          <button onClick={handleLogout}>
            Logout
          </button>
        </aside>

        <main className="student-content">

          <h1>Submit Grievance</h1>
          <p>Submit your complaint or grievance here.</p>

          <div className="grievance-form">

            <form onSubmit={handleGrievanceSubmit}>

              <label>Student ID</label>
              <input
                type="text"
                placeholder="Enter your Student ID"
                required
              />

              <label>Category</label>
              <select required defaultValue="">
                <option value="" disabled>Select Category</option>
                <option>Academic</option>
                <option>Examination</option>
                <option>Hostel</option>
                <option>Fees</option>
                <option>Infrastructure</option>
                <option>Faculty</option>
                <option>Other</option>
              </select>

              <label>Subject</label>
              <input
                type="text"
                placeholder="Enter grievance subject"
                required
              />

              <label>Description</label>
              <textarea
                placeholder="Describe your grievance in detail"
                rows="5"
                required
              />

              <label>Attachment</label>
              <input
                type="file"
                accept="image/*,.pdf,.doc,.docx"
              />

              <button type="submit">
                Submit Grievance
              </button>

            </form>

          </div>

        </main>
      </div>
    )
  }

  // Student Dashboard
  if (page === 'studentDashboard') {
    return (
      <div className="student-layout">

        <aside className="student-sidebar">
          <h2>Student Portal</h2>

          <button onClick={() => setPage('studentDashboard')}>
            Home
          </button>

          <button onClick={() => setPage('submitGrievance')}>
            Submit Grievance
          </button>

          <button onClick={() => setPage('myGrievances')}>
            My Grievances
          </button>

          <button onClick={handleLogout}>
            Logout
          </button>
        </aside>

        <main className="student-content">

          <h1>Student Dashboard</h1>
          <p>Welcome to Student Grievance Portal</p>

          <div className="dashboard-cards">

            <div className="card">
              <h3>Total Complaints</h3>
              <h2>0</h2>
            </div>

            <div className="card">
              <h3>Pending Complaints</h3>
              <h2>0</h2>
            </div>

            <div className="card">
              <h3>Resolved Complaints</h3>
              <h2>0</h2>
            </div>

          </div>

          <div className="recent-box">
            <h2>Recent Grievances</h2>
            <p>No grievances submitted yet.</p>
          </div>

        </main>

      </div>
    )
  }

    // Admin Complaints Page
  if (page === 'adminComplaints') {
    return (
      <div className="admin-layout">

        <aside className="admin-sidebar">
          <h2>Admin Portal</h2>

          <button onClick={() => setPage('adminDashboard')}>
            Dashboard
          </button>

          <button onClick={() => setPage('adminComplaints')}>
            View Complaints
          </button>

          <button onClick={handleLogout}>
            Logout
          </button>
        </aside>

        <main className="admin-content">

          <h1>All Complaints</h1>
          <p>View and manage student grievances.</p>

          <div className="recent-box">

            <table className="grievance-table">
              <thead>
                <tr>
                  <th>Complaint ID</th>
                  <th>Student ID</th>
                  <th>Category</th>
                  <th>Subject</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>GRV001</td>
                  <td>STU001</td>
                  <td>Infrastructure</td>
                  <td>Classroom Facilities</td>
                  <td>30-12-2026</td>
                  <td>
                    <span className="pending-status">
                      Pending
                    </span>
                  </td>
                  <td>
                    <button onClick={() => setPage('resolveGrievance')}>
                      View
                    </button>
                  </td>
                </tr>

                <tr>
                  <td>GRV002</td>
                  <td>STU002</td>
                  <td>Academic</td>
                  <td>Internal Marks</td>
                  <td>29-12-2026</td>
                  <td>
                    <span className="pending-status">
                      Pending
                    </span>
                  </td>
                  <td>
                    <button onClick={() => setPage('resolveGrievance')}>
                      View
                    </button>
                  </td>
                </tr>
              </tbody>

            </table>

          </div>

        </main>

      </div>
    )
  }
    // Resolve Grievance Page
  if (page === 'resolveGrievance') {
    return (
      <div className="admin-layout">

        <aside className="admin-sidebar">
          <h2>Admin Portal</h2>

          <button onClick={() => setPage('adminDashboard')}>
            Dashboard
          </button>

          <button onClick={() => setPage('adminComplaints')}>
            View Complaints
          </button>

          <button onClick={handleLogout}>
            Logout
          </button>
        </aside>

        <main className="admin-content">

          <h1>Resolve Grievance</h1>
          <p>Review the complaint and provide a resolution.</p>

          <div className="grievance-form">

            <h2>Complaint Information</h2>

            <p><strong>Complaint ID:</strong> GRV001</p>
            <p><strong>Student ID:</strong> STU001</p>
            <p><strong>Category:</strong> Infrastructure</p>
            <p><strong>Subject:</strong> Classroom Facilities</p>
            <p><strong>Description:</strong> Classroom fans are not working properly.</p>

            <hr />

            <form onSubmit={(e) => {
              e.preventDefault()
              alert('Grievance updated successfully!')
              setPage('adminComplaints')
            }}>

              <label>Priority</label>
              <select required defaultValue="">
                <option value="" disabled>Select Priority</option>
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>

              <label>Admin Remarks</label>
              <textarea
                placeholder="Enter admin remarks"
                rows="3"
                required
              />

              <label>Resolution Description</label>
              <textarea
                placeholder="Enter resolution details"
                rows="5"
                required
              />

              <label>Update Status</label>
              <select required defaultValue="Resolved">
                <option>Pending</option>
                <option>Resolved</option>
              </select>

              <button type="submit">
                Submit Resolution
              </button>

            </form>

          </div>

        </main>

      </div>
    )
  }
    // Admin Dashboard
  if (page === 'adminDashboard') {
    return (
      <div className="admin-layout">

        <aside className="admin-sidebar">
          <h2>Admin Portal</h2>

          <button onClick={() => setPage('adminDashboard')}>
            Dashboard
          </button>

          <button onClick={() => setPage('adminComplaints')}>
            View Complaints
          </button>

          <button onClick={handleLogout}>
            Logout
          </button>
        </aside>

        <main className="admin-content">

          <h1>Admin Dashboard</h1>
          <p>Welcome to Admin Grievance Portal</p>

          <div className="dashboard-cards">

            <div className="card">
              <h3>Total Complaints</h3>
              <h2>10</h2>
            </div>

            <div className="card">
              <h3>Pending Complaints</h3>
              <h2>6</h2>
            </div>

            <div className="card">
              <h3>Resolved Complaints</h3>
              <h2>4</h2>
            </div>

          </div>

          <div className="recent-box">

            <h2>Complaints by Category</h2>

            <div className="category-list">
              <p>Academic - 3</p>
              <p>Examination - 2</p>
              <p>Hostel - 2</p>
              <p>Infrastructure - 2</p>
              <p>Fees - 1</p>
            </div>

            <button onClick={() => setPage('adminComplaints')}>
              View All Complaints
            </button>

          </div>

        </main>

      </div>
    )
  }
  // Student Signup Page
  if (page === 'signup') {
    return (
      <div className="login-container">

        <div className="login-box">

          <h1>Student Registration</h1>
          <p>Create your student account</p>

          <form onSubmit={handleSignup}>

            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <label>Student ID</label>
            <input
              type="text"
              placeholder="Enter your student ID"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Phone Number</label>
            <input
              type="tel"
              placeholder="Enter your phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="Create password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <label>Confirm Password</label>
            <input
              type="password"
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />

            <button type="submit">Sign Up</button>

          </form>

          <div className="signup-link">
            Already have an account?
            <span onClick={() => setPage('login')}> Login</span>
          </div>

        </div>

      </div>
    )
  }

  // Login Page
  return (
    <div className="login-container">

      <div className="login-box">

        <h1>Welcome Back!</h1>
        <p>Login to access your student grievance portal.</p>

        <form onSubmit={handleLogin}>

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            required
          />

          <label>Select Role</label>

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="Student">Student</option>
            <option value="Admin">Admin</option>
          </select>

          <button type="submit">Login</button>

        </form>

        <div className="signup-link">
          Don't have an account?
          <span onClick={() => setPage('signup')}> Sign Up</span>
        </div>

      </div>

    </div>
  )
}

export default App
