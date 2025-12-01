import { useAuth } from '../AuthContext';
import Header from '../components/Header';
import TimetableTable from '../components/TimetableTable';
import { mockTimetable, VENUES } from '../data/mockData';

const StudentDashboard = () => {
  const { user } = useAuth();

  const studentTimetable = mockTimetable.filter(
    entry => entry.year === user.year && entry.section === user.section
  );

  const substitutions = studentTimetable.filter(entry => entry.isSubstitution);

  return (
    <>
      <Header />
      <div className="page-container">
        <h1 className="page-heading">Student Dashboard</h1>

        <div className="dashboard-container">
          <div className="dashboard-section">
            <h2>My Timetable</h2>
            <p style={{ marginBottom: '20px' }}>
              Year: {user.year} | Section: {user.section}
            </p>
            <TimetableTable data={studentTimetable} />
          </div>

          {substitutions.length > 0 && (
            <div className="dashboard-section">
              <h2>Current Substitutions</h2>
              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>Day</th>
                      <th>Time</th>
                      <th>Subject</th>
                      <th>Faculty</th>
                      <th>Venue</th>
                    </tr>
                  </thead>
                  <tbody>
                    {substitutions.map((sub) => (
                      <tr key={sub.id}>
                        <td>{sub.dayOfWeek}</td>
                        <td>
                          {sub.startTime} - {sub.endTime}
                        </td>
                        <td>{sub.subject}</td>
                        <td>{sub.facultyName}</td>
                        <td>{sub.venue}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <div className="dashboard-section">
            <h2>Available Venues</h2>
            <div className="venue-list">
              {VENUES.map((venue) => (
                <div key={venue.id} className="venue-item">
                  <h4>{venue.name}</h4>
                  <p>Type: {venue.type}</p>
                  <p>Capacity: {venue.capacity}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default StudentDashboard;
