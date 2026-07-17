import React, { useState } from 'react';
import { X, Clock, MapPin, Users, Paperclip, AlignLeft, Bell, Calendar as CalendarIcon, Link as LinkIcon } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { createCalendarEvent, EventCategory, EventColor, EventPriority, RepeatType } from '@/lib/calendar';

interface EventFormModalProps {
  onClose: () => void;
  onSuccess: () => void;
  initialDate?: string;
  initialTime?: string;
}

export default function EventFormModal({ onClose, onSuccess, initialDate, initialTime }: EventFormModalProps) {
  const { userData } = useAuth();
  const [activeTab, setActiveTab] = useState<'details' | 'time' | 'location' | 'reminders'>('details');
  const [isSaving, setIsSaving] = useState(false);

  // Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<EventCategory>('Meeting');
  const [priority, setPriority] = useState<EventPriority>('Medium');
  const [color, setColor] = useState<EventColor>('Blue');
  
  const [startDate, setStartDate] = useState(initialDate || new Date().toISOString().split('T')[0]);
  const [startTime, setStartTime] = useState(initialTime || '10:00');
  const [endDate, setEndDate] = useState(startDate);
  const [endTime, setEndTime] = useState('11:00');
  const [allDay, setAllDay] = useState(false);
  const [repeat, setRepeat] = useState<RepeatType>('None');

  const [location, setLocation] = useState('');
  const [meetingLink, setMeetingLink] = useState('');

  // Complex inputs
  const [reminders, setReminders] = useState<string[]>(['10m']);
  
  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userData?.uid || !title || !startDate) return;

    setIsSaving(true);
    try {
      await createCalendarEvent({
        title,
        description,
        category,
        priority,
        color,
        startDate,
        startTime: allDay ? '' : startTime,
        endDate,
        endTime: allDay ? '' : endTime,
        allDay,
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        repeat,
        createdBy: userData.uid,
        participants: [], // Mapped internally later
        location,
        meetingLink,
        attachments: [], // Handled by separate storage upload logic if implemented
        reminders,
        status: 'Upcoming',
        notes: ''
      });
      onSuccess();
    } catch (err) {
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/40 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-800">New Event</h2>
          <button onClick={onClose} className="p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-700 rounded-full transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Side Tabs */}
          <div className="w-48 bg-slate-50 border-r border-gray-100 p-4 space-y-1">
            <button 
              onClick={() => setActiveTab('details')}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition ${activeTab === 'details' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-200'}`}
            >
              Basic Details
            </button>
            <button 
              onClick={() => setActiveTab('time')}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition ${activeTab === 'time' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-200'}`}
            >
              Date & Time
            </button>
            <button 
              onClick={() => setActiveTab('location')}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition ${activeTab === 'location' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-200'}`}
            >
              Location & Guests
            </button>
            <button 
              onClick={() => setActiveTab('reminders')}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition ${activeTab === 'reminders' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-200'}`}
            >
              Reminders
              {reminders.length > 0 && <span className="bg-blue-200 text-blue-800 text-[10px] px-1.5 py-0.5 rounded">{reminders.length}</span>}
            </button>
          </div>

          {/* Form Content */}
          <form id="event-form" onSubmit={handleSave} className="flex-1 overflow-y-auto p-6">
            
            {activeTab === 'details' && (
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Event Title <span className="text-red-500">*</span></label>
                  <input 
                    type="text" 
                    required autoFocus
                    value={title} onChange={e => setTitle(e.target.value)}
                    placeholder="E.g., Sprint Planning"
                    className="w-full border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 bg-gray-50 py-2.5 px-4"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Category</label>
                    <select value={category} onChange={e => setCategory(e.target.value as any)} className="w-full border-gray-300 rounded-lg focus:ring-blue-500 bg-gray-50">
                      {["Meeting", "Task", "Deadline", "Birthday", "Reminder", "Holiday", "Training", "Interview", "Leave", "Client Meeting"].map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Color</label>
                    <div className="flex items-center gap-2 mt-1">
                      {["Blue", "Green", "Orange", "Purple", "Red"].map(c => (
                        <button type="button" key={c} onClick={() => setColor(c as any)} className={`w-8 h-8 rounded-full border-2 transition ${color === c ? 'border-gray-800 scale-110' : 'border-transparent'} ${
                          c === 'Blue' ? 'bg-blue-500' : c === 'Green' ? 'bg-green-500' : c === 'Orange' ? 'bg-orange-500' : c === 'Purple' ? 'bg-purple-500' : 'bg-red-500'
                        }`} />
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Description</label>
                  <textarea 
                    rows={4}
                    value={description} onChange={e => setDescription(e.target.value)}
                    placeholder="Add details, agendas, or notes..."
                    className="w-full border-gray-300 rounded-lg focus:ring-blue-500 bg-gray-50 py-2.5 px-4"
                  />
                </div>
              </div>
            )}

            {activeTab === 'time' && (
              <div className="space-y-5">
                <div className="flex items-center gap-3 bg-blue-50 p-3 rounded-lg border border-blue-100">
                  <input type="checkbox" id="allday" checked={allDay} onChange={e => setAllDay(e.target.checked)} className="rounded text-blue-600 focus:ring-blue-500 w-4 h-4 cursor-pointer" />
                  <label htmlFor="allday" className="text-sm font-semibold text-blue-900 cursor-pointer">All Day Event</label>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Start Date</label>
                    <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className="w-full border-gray-300 rounded-lg focus:ring-blue-500 bg-gray-50" />
                  </div>
                  {!allDay && (
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Start Time</label>
                      <input type="time" value={startTime} onChange={e => setStartTime(e.target.value)} className="w-full border-gray-300 rounded-lg focus:ring-blue-500 bg-gray-50" />
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">End Date</label>
                    <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} className="w-full border-gray-300 rounded-lg focus:ring-blue-500 bg-gray-50" />
                  </div>
                  {!allDay && (
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">End Time</label>
                      <input type="time" value={endTime} onChange={e => setEndTime(e.target.value)} className="w-full border-gray-300 rounded-lg focus:ring-blue-500 bg-gray-50" />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Repeat</label>
                  <select value={repeat} onChange={e => setRepeat(e.target.value as any)} className="w-full border-gray-300 rounded-lg focus:ring-blue-500 bg-gray-50">
                    <option value="None">Does not repeat</option>
                    <option value="Daily">Every day</option>
                    <option value="Weekly">Every week</option>
                    <option value="Monthly">Every month</option>
                    <option value="Yearly">Every year</option>
                  </select>
                </div>
              </div>
            )}

            {activeTab === 'location' && (
               <div className="space-y-6">
                 <div>
                   <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2"><MapPin className="w-3.5 h-3.5"/> Location</label>
                   <select value={location} onChange={e => setLocation(e.target.value)} className="w-full border-gray-300 rounded-lg focus:ring-blue-500 bg-gray-50">
                     <option value="">Select a location...</option>
                     <option value="Meeting Room A">Meeting Room A</option>
                     <option value="Meeting Room B">Meeting Room B</option>
                     <option value="Main Office">Main Office</option>
                     <option value="Client Location">Client Location</option>
                   </select>
                 </div>
                 
                 <div>
                   <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2"><LinkIcon className="w-3.5 h-3.5"/> Virtual Meeting Link</label>
                   <input type="url" placeholder="https://meet.google.com/..." value={meetingLink} onChange={e => setMeetingLink(e.target.value)} className="w-full border-gray-300 rounded-lg focus:ring-blue-500 bg-gray-50" />
                 </div>

                 <div>
                   <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2"><Users className="w-3.5 h-3.5"/> Invite Guests</label>
                   <div className="border border-gray-200 rounded-lg p-4 bg-gray-50 text-center">
                     <p className="text-sm text-gray-500">Employee directory search will be integrated here.</p>
                     <button type="button" className="mt-2 text-blue-600 text-sm font-medium hover:underline">+ Add Guest by Email</button>
                   </div>
                 </div>
               </div>
            )}

            {activeTab === 'reminders' && (
              <div className="space-y-5">
                <div className="bg-yellow-50 border border-yellow-100 rounded-lg p-3 text-sm text-yellow-800 flex gap-2">
                  <Bell className="w-4 h-4 shrink-0 mt-0.5" />
                  <p>Reminders trigger desktop notifications, emails, and push alerts depending on your notification preferences.</p>
                </div>
                
                <div>
                   <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Configured Reminders</label>
                   <div className="space-y-2">
                     {reminders.map((rem, idx) => (
                       <div key={idx} className="flex items-center gap-3">
                         <select 
                           value={rem}
                           onChange={(e) => {
                             const newRems = [...reminders];
                             newRems[idx] = e.target.value;
                             setReminders(newRems);
                           }}
                           className="flex-1 border-gray-300 rounded-lg focus:ring-blue-500 bg-gray-50"
                         >
                           <option value="At event time">At event time</option>
                           <option value="5m">5 minutes before</option>
                           <option value="10m">10 minutes before</option>
                           <option value="15m">15 minutes before</option>
                           <option value="30m">30 minutes before</option>
                           <option value="1h">1 hour before</option>
                           <option value="1d">1 day before</option>
                         </select>
                         <button 
                           type="button" 
                           onClick={() => setReminders(reminders.filter((_, i) => i !== idx))}
                           className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded"
                         >
                           <X className="w-4 h-4" />
                         </button>
                       </div>
                     ))}
                   </div>
                   <button 
                     type="button"
                     onClick={() => setReminders([...reminders, '30m'])}
                     className="mt-3 text-sm font-medium text-blue-600 hover:underline flex items-center gap-1"
                   >
                     + Add another reminder
                   </button>
                </div>
              </div>
            )}
            
          </form>
        </div>
        
        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex justify-end gap-3 rounded-b-xl">
          <button 
            type="button" 
            onClick={onClose}
            className="px-5 py-2 text-sm font-medium text-gray-600 hover:bg-gray-200 rounded-lg transition"
          >
            Cancel
          </button>
          <button 
            type="submit" 
            form="event-form"
            disabled={isSaving || !title || !startDate}
            className="px-6 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:hover:bg-blue-600 rounded-lg shadow-sm transition"
          >
            {isSaving ? "Saving..." : "Save Event"}
          </button>
        </div>

      </div>
    </div>
  );
}
