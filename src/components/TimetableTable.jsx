const TimetableTable = ({ data, showFaculty = true }) => {
  if (!data || data.length === 0) {
    return <p style={{ color: '#666' }}>No timetable data available.</p>;
  }

  const daysOrder = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const sortedData = [...data].sort((a, b) => {
    const dayComparison = daysOrder.indexOf(a.dayOfWeek) - daysOrder.indexOf(b.dayOfWeek);
    if (dayComparison !== 0) return dayComparison;
    return a.startTime.localeCompare(b.startTime);
  });

  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Day</th>
            <th>Time</th>
            <th>Subject</th>
            {showFaculty && <th>Faculty</th>}
            <th>Year</th>
            <th>Section</th>
            <th>Venue</th>
          </tr>
        </thead>
        <tbody>
          {sortedData.map((entry) => (
            <tr key={entry.id}>
              <td>{entry.dayOfWeek}</td>
              <td>
                {entry.startTime} - {entry.endTime}
              </td>
              <td>
                {entry.subject}
                {entry.isSubstitution && (
                  <span className="substitution-badge">SUBSTITUTION</span>
                )}
              </td>
              {showFaculty && <td>{entry.facultyName || 'N/A'}</td>}
              <td>{entry.year}</td>
              <td>{entry.section}</td>
              <td>{entry.venue}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TimetableTable;
