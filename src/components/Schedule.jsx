import React from 'react';

const Schedule = () => {
  const schedule = [
    { time: '06:00 AM', monday: 'HIIT', tuesday: 'Yoga', wednesday: 'Strength', thursday: 'Boxing', friday: 'Spin', saturday: 'CrossFit', sunday: 'Rest' },
    { time: '08:00 AM', monday: 'Yoga', tuesday: 'HIIT', wednesday: 'Boxing', thursday: 'Strength', friday: 'Yoga', saturday: 'HIIT', sunday: 'Rest' },
    { time: '12:00 PM', monday: 'Express', tuesday: 'Express', wednesday: 'Express', thursday: 'Express', friday: 'Express', saturday: 'Open', sunday: 'Rest' },
    { time: '05:00 PM', monday: 'Boxing', tuesday: 'Spin', wednesday: 'HIIT', thursday: 'Yoga', friday: 'Strength', saturday: 'Open', sunday: 'Rest' },
    { time: '07:00 PM', monday: 'Strength', tuesday: 'Boxing', wednesday: 'Spin', thursday: 'HIIT', friday: 'CrossFit', saturday: 'Yoga', sunday: 'Rest' }
  ];
  
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  
  return (
    <section id="schedule" className="section-clear">
      <div className="container">
        <div className="text-center">
          <span className="subtitle-clear">WEEKLY TIMETABLE</span>
          <h2 className="title-clear">Class <span>Schedule</span></h2>
          <p className="subtitle-clear">Plan your week with our flexible timings</p>
        </div>
        
        <div className="table-responsive">
          <table className="table" style={{ color: 'white', borderCollapse: 'separate', borderSpacing: '0 10px' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #B5FF4B' }}>
                <th style={{ padding: '15px', background: 'rgba(181,255,75,0.1)' }}>Time</th>
                {days.map(day => (
                  <th key={day} style={{ padding: '15px', color: '#B5FF4B' }}>{day}</th>
                ))}
               </tr>
            </thead>
            <tbody>
              {schedule.map((row, index) => (
                <tr key={index} style={{ transition: 'all 0.3s ease' }} className="schedule-row">
                  <td style={{ padding: '15px', fontWeight: 'bold', color: '#B5FF4B', background: 'rgba(181,255,75,0.05)' }}>{row.time}</td>
                  <td style={{ padding: '15px' }}>{row.monday}</td>
                  <td style={{ padding: '15px' }}>{row.tuesday}</td>
                  <td style={{ padding: '15px' }}>{row.wednesday}</td>
                  <td style={{ padding: '15px' }}>{row.thursday}</td>
                  <td style={{ padding: '15px' }}>{row.friday}</td>
                  <td style={{ padding: '15px' }}>{row.saturday}</td>
                  <td style={{ padding: '15px', color: 'rgba(255,255,255,0.3)' }}>{row.sunday}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <style>{`
          .schedule-row:hover {
            background: rgba(181,255,75,0.05);
            transform: scale(1.01);
          }
        `}</style>
      </div>
    </section>
  );
};

export default Schedule;