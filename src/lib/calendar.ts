import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp, updateDoc, doc, deleteDoc, getDocs, query, where, orderBy, getDoc } from "firebase/firestore";

export type EventCategory = "Meeting" | "Task" | "Deadline" | "Birthday" | "Reminder" | "Holiday" | "Training" | "Interview" | "Leave" | "Client Meeting";
export type EventPriority = "High" | "Medium" | "Low";
export type EventColor = "Blue" | "Green" | "Orange" | "Purple" | "Red";
export type EventStatus = "Upcoming" | "Ongoing" | "Completed" | "Cancelled" | "Missed";
export type RepeatType = "None" | "Daily" | "Weekly" | "Monthly" | "Yearly" | "Custom";

export interface CalendarEvent {
  id?: string;
  title: string;
  description: string;
  category: EventCategory;
  priority: EventPriority;
  color: EventColor;
  
  startDate: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endDate: string;
  endTime: string;
  allDay: boolean;
  timeZone: string;
  repeat: RepeatType;

  createdBy: string; // User ID
  participants: string[]; // User IDs

  location: string;
  attachments: { url: string; name: string }[];
  reminders: string[]; // e.g., ["10m", "1h", "1d"]
  
  status: EventStatus;
  meetingLink?: string;
  notes?: string;

  createdAt?: any;
  updatedAt?: any;
}

export interface CalendarReminder {
  id?: string;
  eventId: string;
  userId: string;
  notifyAt: any; // Firestore Timestamp
  notificationType: string[]; // ["desktop", "email", "push"]
  isSent: boolean;
  sentAt?: any;
}

// Utility functions
export const getCalendarEvents = async (userId: string) => {
  const eventsRef = collection(db, "calendarEvents");
  // Simple query for demo. In production, this might query by array-contains for participants
  const q = query(eventsRef, where("createdBy", "==", userId));
  const snap = await getDocs(q);
  return snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as CalendarEvent));
};

export const createCalendarEvent = async (event: Omit<CalendarEvent, "id">) => {
  const eventsRef = collection(db, "calendarEvents");
  const docRef = await addDoc(eventsRef, {
    ...event,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });
  return docRef.id;
};

export const updateCalendarEvent = async (id: string, data: Partial<CalendarEvent>) => {
  const eventRef = doc(db, "calendarEvents", id);
  await updateDoc(eventRef, {
    ...data,
    updatedAt: serverTimestamp()
  });
};

export const deleteCalendarEvent = async (id: string) => {
  const eventRef = doc(db, "calendarEvents", id);
  await deleteDoc(eventRef);
};
