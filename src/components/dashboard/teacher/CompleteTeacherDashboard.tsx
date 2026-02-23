'use client';

import { useState, useEffect, useRef } from 'react';

// Performance Chart Component
function PerformanceChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const data = [
      { label: 'Paper 1', sem1: 58, sem2: 68 },
      { label: 'Paper 2', sem1: 72, sem2: 76 },
      { label: 'Paper 3', sem1: 76, sem2: 82 },
      { label: 'Paper 4', sem1: 78, sem2: 65 }
    ];

    const width = rect.width;
    const height = rect.height;
    const padding = 40;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Draw grid lines
    ctx.strokeStyle = '#f3f4f6';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 5; i++) {
      const y = padding + (i * chartHeight) / 5;
      ctx.beginPath();
      ctx.moveTo(padding, y);
      ctx.lineTo(width - padding, y);
      ctx.stroke();
    }

    // Draw lines function
    const drawLine = (values: number[], color: string) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      
      // Draw line
      ctx.beginPath();
      values.forEach((value, i) => {
        const x = padding + (i * chartWidth) / (values.length - 1);
        const y = padding + chartHeight - (value / 100) * chartHeight;
        
        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      });
      ctx.stroke();
      
      // Draw points
      ctx.fillStyle = color;
      values.forEach((value, i) => {
        const x = padding + (i * chartWidth) / (values.length - 1);
        const y = padding + chartHeight - (value / 100) * chartHeight;
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, 2 * Math.PI);
        ctx.fill();
      });
    };

    // Draw both lines
    drawLine(data.map(d => d.sem1), '#3b82f6');
    drawLine(data.map(d => d.sem2), '#10b981');

    // Draw Y-axis labels
    ctx.fillStyle = '#9ca3af';
    ctx.font = '12px Inter, sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (let i = 0; i <= 5; i++) {
      const value = 100 - (i * 20);
      const y = padding + (i * chartHeight) / 5;
      ctx.fillText(value.toString(), padding - 10, y);
    }

    // Draw X-axis labels
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    data.forEach((d, i) => {
      const x = padding + (i * chartWidth) / (data.length - 1);
      ctx.fillText(d.label, x, height - padding + 10);
    });
  }, []);

  return (
    <canvas 
      ref={canvasRef}
      className="w-full h-full"
      style={{ width: '100%', height: '100%' }}
    />
  );
}

// Calendar Modal Component
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function CalendarModal({ isOpen, onClose }: ModalProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  
  if (!isOpen) return null;
  
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    const days = [];
    
    // Previous month days
    const prevMonth = new Date(year, month - 1, 0);
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      days.push({
        day: prevMonth.getDate() - i,
        isCurrentMonth: false,
        isToday: false
      });
    }
    
    // Current month days
    const today = new Date();
    for (let day = 1; day <= daysInMonth; day++) {
      const isToday = year === today.getFullYear() && month === today.getMonth() && day === today.getDate();
      days.push({
        day,
        isCurrentMonth: true,
        isToday
      });
    }
    
    // Next month days
    const remainingDays = 42 - days.length;
    for (let day = 1; day <= remainingDays; day++) {
      days.push({
        day,
        isCurrentMonth: false,
        isToday: false
      });
    }
    
    return days;
  };
  
  const goToPrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };
  
  const goToNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };
  
  const days = getDaysInMonth(currentDate);
  
  return (
    <div className="absolute top-full right-0 mt-2 bg-white rounded-2xl w-[320px] border border-[#e8e8e8] shadow-xl z-50">
      <div className="p-4">
        <div className="flex justify-between items-center mb-4">
          <button onClick={goToPrevMonth} className="w-8 h-8 flex items-center justify-center border border-[#e0e0e0] bg-white hover:bg-[#f5f5f5] rounded-lg text-[#6b7280] transition-colors text-lg">‹</button>
          <span className="text-lg font-semibold text-[#1a1a1a]">{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</span>
          <button onClick={goToNextMonth} className="w-8 h-8 flex items-center justify-center border border-[#e0e0e0] bg-white hover:bg-[#f5f5f5] rounded-lg text-[#6b7280] transition-colors text-lg">›</button>
        </div>
        
        <div className="grid grid-cols-7 gap-1 mb-4">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="text-center text-xs font-semibold text-[#6b7280] py-2 uppercase">{day}</div>
          ))}
          {days.map((dayObj, i) => (
            <button
              key={i}
              onClick={onClose}
              className={`w-8 h-8 text-sm rounded-lg transition-colors ${
                dayObj.isToday 
                  ? 'bg-[#2d2d2d] text-white font-semibold'
                  : dayObj.isCurrentMonth
                    ? 'text-[#1a1a1a] hover:bg-[#f3f4f6]'
                    : 'text-[#9ca3af] hover:bg-[#f3f4f6]'
              }`}
            >
              {dayObj.day}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// Test Modal Component
function TestModal({ isOpen, onClose }: ModalProps) {
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[9999] p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#e8e8e8]" onClick={(e: React.MouseEvent) => e.stopPropagation()}>
        <div className="modal-header flex justify-between items-center p-6 border-b border-[#e8e8e8] sticky top-0 bg-white z-10">
          <h1 className="text-xl font-semibold text-[#1a1a1a]">Set Upcoming Test Exam Schedule</h1>
          <button onClick={onClose} className="close-btn text-2xl p-1 text-[#6b7280] hover:text-[#1a1a1a] hover:bg-[#f3f4f6] rounded-lg transition-colors">
            ×
          </button>
        </div>
        
        <div className="modal-content p-8">
          <div className="form-group mb-7">
            <label className="form-label block text-sm font-semibold mb-2.5 text-[#1a1a1a]">Test name</label>
            <div className="input-with-button flex gap-3">
              <input 
                type="text" 
                className="form-input flex-1 px-4 py-3 border border-[#e0e0e0] bg-[#fafaf9] rounded-lg text-sm outline-none focus:border-[#6b7280] focus:bg-white transition-all text-[#1a1a1a]" 
                placeholder="Enter test name"
              />
              <button className="add-description-btn px-5 py-3 border border-[#e0e0e0] bg-white rounded-lg text-sm font-medium text-[#6b7280] hover:bg-[#f3f4f6] transition-colors whitespace-nowrap">
                Add Description
              </button>
            </div>
          </div>

          <div className="form-group mb-7">
            <div className="form-row grid grid-cols-2 gap-4">
              <div>
                <label className="form-label block text-sm font-semibold mb-2.5 text-[#1a1a1a]">Select Class</label>
                <select className="form-input w-full px-4 py-3 border border-[#e0e0e0] bg-[#fafaf9] rounded-lg text-sm outline-none text-[#1a1a1a] focus:border-[#6b7280] focus:bg-white transition-colors" id="classSelect">
                  <option value="">Choose a class</option>
                  <option value="btech-sem1">B.Tech [Sem 1]</option>
                  <option value="btech-sem2">B.Tech [Sem 2] Gita</option>
                  <option value="btech-sem3">B.Tech [Sem 3]</option>
                  <option value="btech-sem4">B.Tech [Sem 4]</option>
                </select>
              </div>
              <div>
                <label className="form-label block text-sm font-semibold mb-2.5 text-[#1a1a1a]">Select Subject</label>
                <select className="form-input w-full px-4 py-3 border border-[#e0e0e0] bg-[#fafaf9] rounded-lg text-sm outline-none text-[#1a1a1a] focus:border-[#6b7280] focus:bg-white transition-colors" id="subjectSelect">
                  <option value="">Choose a subject</option>
                  <option value="java">Java</option>
                  <option value="python">Python</option>
                  <option value="dbms">DBMS</option>
                  <option value="dsa">Data Structures</option>
                  <option value="web">Web Development</option>
                </select>
              </div>
            </div>
          </div>

          <div className="form-group mb-7">
            <div className="form-row grid grid-cols-3 gap-4">
              <div>
                <label className="form-label block text-sm font-semibold mb-2.5 text-[#1a1a1a]">Date</label>
                <div className="input-wrapper relative">
                  <input 
                    type="text" 
                    className="input-with-icon w-full px-4 py-3 pr-12 border border-[#e0e0e0] bg-[#fafaf9] rounded-lg text-sm cursor-pointer text-[#1a1a1a] transition-colors" 
                    id="dateInput" 
                    value="Oct 3, 2025" 
                    readOnly 
                  />
                  <svg className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#6b7280] pointer-events-none" viewBox="0 0 256 256">
                    <rect x="40" y="40" width="176" height="176" rx="8" fill="none" stroke="currentColor" strokeWidth="16"/>
                    <line x1="176" y1="24" x2="176" y2="56" fill="none" stroke="currentColor" strokeWidth="16"/>
                    <line x1="80" y1="24" x2="80" y2="56" fill="none" stroke="currentColor" strokeWidth="16"/>
                    <line x1="40" y1="88" x2="216" y2="88" fill="none" stroke="currentColor" strokeWidth="16"/>
                    <circle cx="128" cy="152" r="16"/>
                  </svg>
                </div>
              </div>
              <div>
                <label className="form-label block text-sm font-semibold mb-2.5 text-[#1a1a1a]">Time</label>
                <div className="input-wrapper relative">
                  <input 
                    type="text" 
                    className="input-with-icon w-full px-4 py-3 pr-12 border border-[#e0e0e0] bg-[#fafaf9] rounded-lg text-sm cursor-pointer text-[#1a1a1a] transition-colors" 
                    id="timeInput" 
                    value="12:30 PM" 
                    readOnly 
                  />
                  <svg className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#6b7280] pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12 6 12 12 16 14"/>
                  </svg>
                </div>
              </div>
              <div>
                <label className="form-label block text-sm font-semibold mb-2.5 text-[#1a1a1a]">Duration</label>
                <div className="input-wrapper relative">
                  <input 
                    type="text" 
                    className="input-with-icon w-full px-4 py-3 pr-12 border border-[#e0e0e0] bg-[#fafaf9] rounded-lg text-sm cursor-pointer text-[#1a1a1a] transition-colors" 
                    id="durationInput" 
                    value="3h 00m" 
                    readOnly 
                  />
                  <svg className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#6b7280] pointer-events-none" viewBox="0 0 256 256">
                    <polyline points="80 176 128 224 176 176" fill="none" stroke="currentColor" strokeWidth="16"/>
                    <polyline points="80 80 128 32 176 80" fill="none" stroke="currentColor" strokeWidth="16"/>
                  </svg>
                </div>
              </div>
            </div>
            <p className="info-text text-sm mt-3 text-[#6b7280]">
              This test will place on Oct 3, 2025 from 12:30 PM until 3:30 PM
            </p>
          </div>

          <div className="form-group mb-7">
            <h2 className="section-title text-base font-semibold text-[#1a1a1a] mb-4">Add Mock Test</h2>
            <div className="tests-panel bg-white border border-[#e8e8e8] rounded-2xl p-6">
              <div className="tests-header flex justify-between items-center mb-4">
                <span className="tests-header-title text-base font-medium text-[#1a1a1a]">Recently generated tests paper</span>
                <a href="#" className="see-all-link text-sm text-[#6b7280] hover:text-[#1a1a1a] font-medium transition-colors">See all</a>
              </div>
              
              <div className="space-y-0">
                {[
                  { name: 'JEE_Mains_MockTest_AI', date: 'May 16, 2025' },
                  { name: 'NEET_MockTest_AI', date: 'May 18, 2025' },
                  { name: 'JEE_Mains_MockTest_AI', date: 'June 8, 2025' },
                  { name: 'JEE_Mains_MockTest_AI', date: 'June 13, 2025' }
                ].map((test, index) => (
                  <div 
                    key={index}
                    className="test-item flex justify-between items-center py-4 cursor-pointer hover:bg-[#fafaf9] rounded-lg px-2 transition-colors"
                  >
                    <div className="test-left flex items-center gap-4">
                      <div className={`radio w-5 h-5 border-2 rounded-full relative cursor-pointer transition-all ${
                        index === 0 
                          ? 'border-[#2d2d2d] bg-[#2d2d2d]' 
                          : 'border-[#e0e0e0]'
                      }`}>
                        {index === 0 && (
                          <div className="w-2.5 h-2.5 bg-white rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
                        )}
                      </div>
                      <span className="test-name text-sm font-medium text-[#1a1a1a]">{test.name}</span>
                    </div>
                    <span className="test-date text-sm text-[#6b7280] font-normal">{test.date}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="submit-btn ml-auto flex items-center gap-2 px-7 py-3.5 bg-[#2d2d2d] text-white rounded-xl text-base font-semibold hover:bg-[#1a1a1a] transition-colors"
          >
            <span className="text-lg">+</span>
            Add to Upcoming Test
          </button>
        </div>
      </div>
    </div>
  );
}

export default function CompleteTeacherDashboard() {
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [testModalOpen, setTestModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#faf8f6]">
      <div className="flex-1">
        <main className="pt-2 pr-6 pb-6 pl-2">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-[#1a1a1a]">Dashboard</h1>
            <div className="flex items-center gap-3">
              <div className="relative">
                <button 
                  onClick={() => setCalendarOpen(!calendarOpen)}
                  className="flex items-center gap-2 px-3 py-2 border border-[#e5e5e5] rounded-lg bg-white hover:bg-[#f5f5f5] text-xs font-medium"
                >
                  Monthly
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m6 9 6 6 6-6"/>
                  </svg>
                </button>
                <CalendarModal isOpen={calendarOpen} onClose={() => setCalendarOpen(false)} />
              </div>
              <button className="flex items-center gap-2 px-3 py-2 border border-[#e5e5e5] rounded-lg bg-white hover:bg-[#f5f5f5] text-xs font-medium">
                <svg width="14" height="14" fill="currentColor" viewBox="0 0 256 256">
                  <path d="M74.34,85.66A8,8,0,0,1,85.66,74.34L120,108.69V24a8,8,0,0,1,16,0v84.69l34.34-34.35a8,8,0,0,1,11.32,11.32l-48,48a8,8,0,0,1-11.32,0ZM240,136v64a16,16,0,0,1-16,16H32a16,16,0,0,1-16-16V136a16,16,0,0,1,16-16H84.4a4,4,0,0,1,2.83,1.17L111,145a24,24,0,0,0,34,0l23.8-23.8A4,4,0,0,1,171.6,120H224A16,16,0,0,1,240,136Z"/>
                </svg>
                Export
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 mb-6 border border-[#e8e8e8]">
            <div className="grid grid-cols-3 gap-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#ECE1D1] rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg width="24" height="24" fill="#8B7355" viewBox="0 0 256 256">
                    <path d="M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z"/>
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-[#6b7280] mb-1">Student Enrolled</div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-semibold text-[#1a1a1a]">546</span>
                    <span className="text-xs bg-[#ECF4E6] text-[#65834E] px-2 py-1 rounded font-medium">256 active students today</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 border-l border-[#e8e8e8] pl-6">
                <div className="w-12 h-12 bg-[#E8E7D5] rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg width="24" height="24" fill="#434027" viewBox="0 0 256 256">
                    <path d="M200,75.64V40a16,16,0,0,0-16-16H72A16,16,0,0,0,56,40V76a16.07,16.07,0,0,0,6.4,12.8L114.67,128,62.4,167.2A16.07,16.07,0,0,0,56,180v36a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V180.36a16.08,16.08,0,0,0-6.35-12.76L141.27,128l52.38-39.6A16.05,16.05,0,0,0,200,75.64Z"/>
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-[#6b7280] mb-1">Average class performance</div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-semibold text-[#1a1a1a]">88.5%</span>
                    <span className="text-xs bg-[#ECF4E6] text-[#65834E] px-2 py-1 rounded font-medium">+5.8% improvement this month</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 border-l border-[#e8e8e8] pl-6">
                <div className="w-12 h-12 bg-[#CFE8E2] rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg width="24" height="24" fill="#2d5f52" viewBox="0 0 256 256">
                    <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48A8,8,0,0,1,192,128Z"/>
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-[#6b7280] mb-1">Test Conducted</div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-semibold text-[#1a1a1a]">3</span>
                    <span className="text-xs bg-[#F4ECE6] text-[#89694A] px-2 py-1 rounded font-medium">5 Schedules Tests this month</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-6">
            <div className="bg-white rounded-2xl p-5 border border-[#e8e8e8]">
              <div className="flex justify-between items-start mb-5">
                <div>
                  <h2 className="text-lg font-semibold text-[#1a1a1a] mb-1">Previous Exam Test Performances</h2>
                  <p className="text-xs text-[#9ca3af]">Highlights the highest scoring students</p>
                </div>
                <select className="px-3 py-2 border border-[#e0e0e0] rounded-lg text-xs bg-white focus:outline-none focus:ring-2 focus:ring-gray-200">
                  <option>B.Tech [Sem-3] [DBMS]</option>
                  <option>B.Tech [Sem-1] [Java]</option>
                  <option>B.Tech [Sem-2] [Python]</option>
                </select>
              </div>
              
              <div className="space-y-2">
                {[
                  { name: 'Rajat bhatia', score: 95, rank: 1 },
                  { name: 'Arjun Kale', score: 88, rank: 2 },
                  { name: 'Chirag Iyer', score: 82, rank: 3 },
                  { name: 'Anmol Mehra', score: 85, rank: 4 },
                  { name: 'Swastik Khatua', score: 86, rank: 5 }
                ].map((student, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-28 text-xs text-[#374151] font-medium">{student.name}</div>
                    <div className="flex-1 h-6 bg-[#f3f4f6] rounded-lg relative overflow-hidden">
                      <div 
                        className="h-full bg-[#D4D0B8] rounded-lg relative cursor-pointer transition-all hover:bg-[#c4c0a8] group"
                        style={{ width: `${student.score}%` }}
                      >
                        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-[#2d2d2d] text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-lg">
                          Score: {student.score}%
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="flex justify-between text-xs text-[#9ca3af] mt-3 pl-32">
                <span>0%</span>
                <span>20%</span>
                <span>40%</span>
                <span>60%</span>
                <span>80%</span>
                <span>100%</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-[#e8e8e8]">
              <div className="flex justify-between items-center mb-5">
                <div>
                  <h2 className="text-lg font-semibold text-[#1a1a1a] mb-1">Scheduled Tests</h2>
                  <p className="text-xs text-[#9ca3af]">All Schedules upcoming test</p>
                </div>
                <button 
                  onClick={() => setTestModalOpen(true)}
                  className="flex items-center gap-2 px-3 py-2 bg-[#2d2d2d] text-white rounded-lg text-xs font-medium hover:bg-[#1a1a1a] transition-colors"
                >
                  <svg width="14" height="14" fill="currentColor" viewBox="0 0 256 256">
                    <path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"/>
                  </svg>
                  Add Tests
                </button>
              </div>

              <div className="space-y-3">
                <div className="bg-[#fafaf9] rounded-xl p-4 border border-[#e8e8e8]">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-[#6b7280]">Tue, 12 June</span>
                      <span className="px-2 py-1 bg-[#DBE6CF] text-[#4A5141] text-xs font-medium rounded-full">Upcoming</span>
                    </div>
                    <div className="flex gap-1">
                      <button className="px-2 py-1 text-xs border border-[#e0e0e0] rounded-lg bg-white hover:bg-[#f5f5f5] transition-colors">View Paper</button>
                      <button className="px-2 py-1 text-xs border border-[#e0e0e0] rounded-lg bg-white hover:bg-[#f5f5f5] transition-colors">Modify</button>
                      <button className="px-1 py-1 text-gray-400 hover:text-gray-600">⋮</button>
                    </div>
                  </div>
                  <h3 className="text-sm font-semibold text-[#1a1a1a] mb-2">Python Advanced</h3>
                  <div className="flex gap-4 text-xs text-[#6b7280]">
                    <div className="flex items-center gap-1">
                      <svg width="12" height="12" fill="currentColor" viewBox="0 0 256 256">
                        <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48A8,8,0,0,1,192,128Z"/>
                      </svg>
                      <span>10:30 AM</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <svg width="12" height="12" fill="currentColor" viewBox="0 0 256 256">
                        <path d="M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c18.84-32.56,52.14-52,89.07-52s70.23,19.44,89.07,52a8,8,0,1,0,13.85-8Z"/>
                      </svg>
                      <span>12th section B</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <svg width="12" height="12" fill="currentColor" viewBox="0 0 256 256">
                        <path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM40,112H80v32H40Zm56,0H216v32H96ZM40,160H216v32H40Z"/>
                      </svg>
                      <span>25 Questions</span>
                    </div>
                  </div>
                </div>

                <div className="bg-[#fafaf9] rounded-xl p-4 border border-[#e8e8e8] opacity-60">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-[#6b7280]">Tue, 12 June</span>
                      <span className="px-2 py-1 bg-[#F4ECE6] text-[#89694A] text-xs font-medium rounded-full">Completed</span>
                    </div>
                    <div className="flex gap-1">
                      <button className="px-2 py-1 text-xs border border-[#e0e0e0] rounded-lg bg-white hover:bg-[#f5f5f5] transition-colors">View Analytics</button>
                      <button className="px-1 py-1 text-gray-400 hover:text-gray-600">⋮</button>
                    </div>
                  </div>
                  <h3 className="text-sm font-semibold text-[#1a1a1a] mb-2">JAVA Core</h3>
                  <div className="flex gap-4 text-xs text-[#6b7280]">
                    <div className="flex items-center gap-1">
                      <svg width="12" height="12" fill="currentColor" viewBox="0 0 256 256">
                        <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48A8,8,0,0,1,192,128Z"/>
                      </svg>
                      <span>2:30 PM</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <svg width="12" height="12" fill="currentColor" viewBox="0 0 256 256">
                        <path d="M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c18.84-32.56,52.14-52,89.07-52s70.23,19.44,89.07,52a8,8,0,1,0,13.85-8Z"/>
                      </svg>
                      <span>12th section B</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <svg width="12" height="12" fill="currentColor" viewBox="0 0 256 256">
                        <path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM40,112H80v32H40Zm56,0H216v32H96ZM40,160H216v32H40Z"/>
                      </svg>
                      <span>25 Questions</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-5 border border-[#e8e8e8]">
              <div className="flex justify-between items-start mb-5">
                <div>
                  <h2 className="text-lg font-semibold text-[#1a1a1a] mb-1">Class Performances</h2>
                  <p className="text-xs text-[#9ca3af]">View the Performances of classes</p>
                </div>
                <select className="px-3 py-2 border border-[#e0e0e0] rounded-lg text-xs bg-white focus:outline-none focus:ring-2 focus:ring-gray-200">
                  <option>DaFSuC</option>
                  <option>DBMS</option>
                  <option>Java</option>
                  <option>Python</option>
                </select>
              </div>
              
              <div className="h-48 mb-4">
                <PerformanceChart />
              </div>

              <div className="flex gap-4 mb-4">
                <div className="flex items-center gap-2 text-xs text-[#6b7280]">
                  <div className="w-2 h-2 bg-[#3b82f6] rounded-full"></div>
                  <span>B.Tech [Sem 1]</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#6b7280]">
                  <div className="w-2 h-2 bg-[#10b981] rounded-full"></div>
                  <span>B.Tech [Sem 2] Gita</span>
                </div>
              </div>

              <div className="border-t border-[#e8e8e8] pt-3">
                <div className="grid grid-cols-3 gap-4 text-xs font-semibold text-[#9ca3af] uppercase tracking-wide mb-2 px-1">
                  <div>Test Name</div>
                  <div>Attempt Date</div>
                  <div className="text-right">Class Accuracy</div>
                </div>
                <div className="grid grid-cols-3 gap-4 text-xs text-[#374151] px-1 py-1">
                  <div className="font-medium">Paper 1</div>
                  <div>16 Nov, 2025</div>
                  <div className="text-right">
                    <span className="font-semibold">76.21%</span>
                    <span className="text-[#10b981] text-xs ml-2">+5.6</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-[#e8e8e8]">
              <div className="flex justify-between items-center mb-5">
                <div>
                  <h2 className="text-lg font-semibold text-[#1a1a1a] mb-1">Recent Activity</h2>
                  <p className="text-xs text-[#9ca3af]">Check activity of students</p>
                </div>
                <button className="text-gray-400 hover:text-gray-600 text-lg">⋮</button>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-2">
                  <div 
                    className="w-6 h-6 bg-[#fafaf9] border border-[#e8e8e8] rounded-lg flex items-center justify-center cursor-pointer flex-shrink-0"
                    onClick={() => setCalendarOpen(true)}
                  >
                    <svg width="14" height="14" fill="#6b7280" viewBox="0 0 256 256">
                      <path d="M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z"/>
                    </svg>
                  </div>
                  <div className="flex-1">
                    <div className="inline-block text-xs bg-[#f3f4f6] text-[#6b7280] px-2 py-1 rounded-lg font-medium">
                      Today
                    </div>
                  </div>
                </div>

                {[
                  { name: 'Aarav Sharma', action: 'completed the Physics – Chapter 5 Test with a score of 78%', time: '9:20 AM', color: '#F7E6C6', hasButton: true },
                  { name: 'Aarav Sharma', action: 'completed the Physics – Chapter 5 Test with a score of 78%', time: '9:20 AM', color: '#E2F1CD', badge: 'Inheritance Quiz' },
                  { name: 'Suman yadav', action: 'completed the Physics – Chapter 5 Test with a score of 78%', time: '9:20 AM', color: '#D1E8E6', badge: 'Inheritance Quiz' },
                  { name: 'Aarav Sharma', action: 'completed the Physics – Chapter 5 Test with a score of 78%', time: '9:20 AM', color: '#F7E6C6', badge: 'Inheritance Quiz' }
                ].map((activity, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <div 
                      className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: activity.color }}
                    >
                      <svg width="12" height="12" viewBox="0 0 256 256" fill="#374151">
                        <path d="M212,76V72a44,44,0,0,0-74.86-31.31,3.93,3.93,0,0,0-1.14,2.8v88.72a4,4,0,0,0,6.2,3.33A47.67,47.67,0,0,1,167.68,128a8.18,8.18,0,0,1,8.31,7.58,8,8,0,0,1-8,8.42,32,32,0,0,0-32,32v33.88a4,4,0,0,0,1.49,3.12,47.92,47.92,0,0,0,74.21-17.16,4,4,0,0,0-4.49-5.56A68.06,68.06,0,0,1,192,192h-7.73a8.18,8.18,0,0,1-8.25-7.47,8,8,0,0,1,8-8.53h8a51.6,51.6,0,0,0,24-5.88v0A52,52,0,0,0,212,76Z"/>
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs text-[#6b7280] leading-relaxed mb-1">
                        <span className="font-semibold text-[#1a1a1a]">{activity.name}</span> {activity.action}
                        <span className="text-[#9ca3af] text-xs ml-1">· {activity.time}</span>
                      </div>
                      {activity.hasButton && (
                        <button className="text-xs bg-[#f3f4f6] text-[#6b7280] px-2 py-1 rounded-lg hover:bg-[#e5e7eb] transition-colors font-medium">
                          See Result
                        </button>
                      )}
                      {activity.badge && (
                        <div className="text-xs bg-[#f3f4f6] text-[#6b7280] px-2 py-1 rounded-lg inline-block font-medium">
                          {activity.badge}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>

      <TestModal isOpen={testModalOpen} onClose={() => setTestModalOpen(false)} />
    </div>
  );
}