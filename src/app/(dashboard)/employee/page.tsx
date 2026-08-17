"use client";
import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import Image from "next/image";
import NavbarBreakStatus from "@/components/NavbarBreakStatus";
import {
  collection, onSnapshot, query, orderBy, addDoc, serverTimestamp,
  where, updateDoc, doc, setDoc, writeBatch, getDocs,
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { useAuth } from "@/context/AuthContext";
import { auth, db, storage } from "@/lib/firebase";
import { checkIn, checkOut, getTodayAttendance } from "@/lib/attendance";
import { saveDailyUpdate } from "@/lib/dailyUpdates";
import { triggerEmailNotification, triggerWhatsAppNotification } from "@/lib/notifications";
import EmployeeAttendanceView from "./views/EmployeeAttendanceView";

import { useWorkspace } from "@/context/WorkspaceContext";
import CallHistory from "@/components/CallHistory";
import MeetPanel from "@/components/MeetPanel";
import IncomingCallListener from "@/components/IncomingCallListener";
import MeetView from "@/components/MeetView";
import ApplyLeaveForm from "@/components/leave/ApplyLeaveForm";
import { createPortal } from "react-dom";

import BreakPanel from "@/components/BreakPanel";
import {
  getActiveBreak,
  getTodayDateStr,
  type Break,
} from "@/lib/breakTracking";

import DashboardView from "./views/DashboardView";
import WorkUpdateView from "./views/WorkUpdateView";
import DailySheetView from "./views/DailySheetView";
import AttendanceView from "./views/AttendanceView";
import UnifiedNotificationsView from "./views/NotificationsView";
import CalendarModal from "./views/CalendarView";
import HolidaysView from "./views/HolidaysView";
import LeaveHistoryView from "./views/LeaveHistoryView";
import LeaveRequestView from "./views/LeaveRequestView";
import SettingsView from "./views/SettingsView";
import EnhancedProfileView from "./views/EnhancedProfileView";
import EmployeeDirectoryView from "./views/EmployeeDirectoryView";
import AppraisalView from "./views/AppraisalView";
import JobsView from "./views/JobsView";
import OrgChartView from "./views/OrgChartView";
import CompanyPoliciesView from "./views/CompanyPoliciesView";
import FeedbackView from "./views/FeedbackView";

import HelpView from "./views/HelpView";
import ProjectManagement from "./views/projectmanagement";
import { LeaveType } from "@/types/leave";
import Payslips from "./views/Payslips";
import EmployeeTasksView from "./views/EmployeeTasksView";
import TeamTasksView from "./views/TeamTasksView";
import RegularizationView from "./views/RegularizationView";
import EnhancedLeaveView from "./views/EnhancedLeaveView";
import ExpenseView from "./views/ExpenseView";
import DocumentVaultView from "./views/DocumentVaultView";
import AIChatBot from "./views/AIChatBot";
import AdvanceSalaryView from "./views/AdvanceSalaryView";
import PurchaseRequestsView from "./views/PurchaseRequestsView";
import DocumentEditor from "./views/DocumentEditor";

// ── IMPORT MeetChat overlay ──────────────────────────────
// Change this path to wherever your MeetChatAppUpdated file lives
import MeetChatAppUpdated from "@/components/MeetChatAppUpdated";
import {
  LayoutGrid,
  Users,
  FileCheck,
  ClipboardList,
  Calendar,
  Clock,
  Folder,
  Receipt,
  Palmtree,
  User,
  HelpCircle,
  Settings,
  LogOut,
  History,
  BarChart,
  Briefcase,
  MessageSquare,
  Bell,
  Bot,
  Edit
} from "lucide-react";

// ── Types ─────────────────────────────────────────────────
type ViewType =
  | "dashboard" | "work-update" | "daily-sheet" | "attendance" | "notifications"
  | "calendar" | "holidays" | "leave-history" | "leave-request"
  | "profile" | "help" | "projects" | "meet" | "regularization"
  | "tasks" | "team" | "reports" | "settings" | "payslips"
  | "expenses" | "enhanced-leave" | "directory" | "appraisals" | "jobs" | "org-chart" | "policies" | "feedback" | "documents" | "advance-salary" | "purchase-requests" | "live-docs" | "ai-chat";

type LeaveRequest = {
  id: string;
  leaveType: LeaveType;
  fromDate: string;
  toDate: string;
  reason: string;
  status: "Pending" | "Approved" | "Rejected";
  createdAt: any;
  notificationRead?: boolean;
};

type ChatNotif = {
  id: string;
  fromUid: string;
  fromName: string;
  message: string;
  chatId: string;
  timestamp: any;
  read: boolean;
};

// ── Helpers ───────────────────────────────────────────────
const formatTime = (ts: any) =>
  ts ? ts.toDate().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "--";

const formatTotal = (min = 0) => {
  if (min < 0) min = 0;
  return `${Math.floor(min / 60)}h ${min % 60}m`;
};

// ── Data ──────────────────────────────────────────────────
const holidays = [
  { date: "2026-01-01", title: "New Year" },
  { date: "2026-01-13", title: "Bhogi" },
  { date: "2026-01-14", title: "Pongal" },
  { date: "2026-03-04", title: "Holi" },
  { date: "2026-03-19", title: "Ugadi" },
  { date: "2026-06-26", title: "Muharram" },
  { date: "2026-08-28", title: "Raksha Bandan" },
  { date: "2026-09-04", title: "Janmastami" },
  { date: "2026-09-14", title: "Ganesh Chaturthi" },
  { date: "2026-10-02", title: "Gandhi Jayanthi" },
  { date: "2026-10-20", title: "Dussehra" },
  { date: "2026-11-09", title: "Diwali" },
  { date: "2026-12-25", title: "Christmas" },
];

const isSunday = (y: number, m: number, d: number) => new Date(y, m, d).getDay() === 0;
const isSecondSaturday = (y: number, m: number, d: number) => new Date(y, m, d).getDay() === 6 && d >= 8 && d <= 14;
const isFourthSaturday = (y: number, m: number, d: number) => new Date(y, m, d).getDay() === 6 && d >= 22 && d <= 28;
const isFifthSaturday = (y: number, m: number, d: number) => new Date(y, m, d).getDay() === 6 && d >= 29;
const isHoliday = (dateStr: string): { title: string } | null => {
  const holiday = holidays.find(h => h.date === dateStr);
  return holiday ? { title: holiday.title } : null;
};

const getSidebarItems = (isLead: boolean): [ViewType, string, React.ReactNode][] => [
  ["dashboard", "Dashboard", <LayoutGrid key="dashboard" className="w-5 h-5" />],
  ...(isLead ? [["team", "Team Tasks", <Users key="team" className="w-5 h-5" />] as [ViewType, string, React.ReactNode]] : []),
  ["tasks", "My Tasks", <FileCheck key="tasks" className="w-5 h-5" />],
  ["daily-sheet", "Daily Sheet", <Calendar key="daily-sheet" className="w-5 h-5" />],
  ["attendance", "Attendance", <Clock key="attendance" className="w-5 h-5" />],
  ["projects", "Projects", <Folder key="projects" className="w-5 h-5" />],
  ["payslips", "Payslips", <Receipt key="payslips" className="w-5 h-5" />],
  ["appraisals", "Appraisals", <BarChart key="appraisals" className="w-5 h-5" />],
  ["jobs", "Jobs", <Briefcase key="jobs" className="w-5 h-5" />],
  ["policies", "Policies", <Folder key="policies" className="w-5 h-5" />],
  ["feedback", "Feedback", <MessageSquare key="feedback" className="w-5 h-5" />],
  ["expenses", "Expenses", <Receipt key="expenses" className="w-5 h-5" />],
  ["purchase-requests", "Purchase Requests", <Receipt key="purchase-requests" className="w-5 h-5" />],
  ["advance-salary", "Advance Salary", <Receipt key="advance-salary" className="w-5 h-5" />],
  ["enhanced-leave", "Apply Leave", <Palmtree key="enhanced-leave" className="w-5 h-5" />],
  ["regularization", "Regularization", <History key="regularization" className="w-5 h-5" />],
  ["documents", "Documents", <Folder key="documents" className="w-5 h-5" />],
  ["live-docs", "Live Docs", <Edit key="live-docs" className="w-5 h-5" />],
  ["ai-chat", "AI Assistant", <Bot key="ai-chat" className="w-5 h-5" />],
  ["profile", "Profile", <User key="profile" className="w-5 h-5" />],
  ["help", "Help", <HelpCircle key="help" className="w-5 h-5" />],
];

// ── Notification Dropdown ─────────────────────────────────

// ── Main Dashboard ────────────────────────────────────────
export default function ZohoStyleEmployeeDashboard() {
  const { user, loading, userData } = useAuth();
  const router = useRouter();

  // ── ✅ NEW: MeetChat overlay state ──────────────────────
  const [showMeetChat, setShowMeetChat] = useState(false);
  const [chatTargetUid, setChatTargetUid] = useState<string | null>(null);


  const [showCalendar, setShowCalendar] = useState(false);
  const [totalSeconds, setTotalSeconds] = useState<number>(0);
  const [users, setUsers] = useState<any[]>([]);
  const { activeModule: activeViewRaw, setActiveModule: changeView } = useWorkspace();
  const activeView = activeViewRaw as ViewType;

  // activeView effects moved down below state declarations

  const [attendance, setAttendance] = useState<any>(null);
  const [busy, setBusy] = useState(false);
  const [task, setTask] = useState("");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");
  const [messages, setMessages] = useState<string[]>([]);
  const [announcements, setAnnouncements] = useState<{ id: string; text: string }[]>([]);
  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>([]);
  const [leaveType, setLeaveType] = useState<LeaveType>("casual");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [leaveReason, setLeaveReason] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [leaveMsg, setLeaveMsg] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profilePhoto, setProfilePhoto] = useState<string>("");
  const [uploading, setUploading] = useState(false);
  const [querySubject, setQuerySubject] = useState("");
  const [queryMessage, setQueryMessage] = useState("");
  const [querySubmitting, setQuerySubmitting] = useState(false);
  const [queryMsg, setQueryMsg] = useState("");
  const [calendarDate, setCalendarDate] = useState(new Date());
  const [showAttendanceSummary, setShowAttendanceSummary] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [projects, setProjects] = useState<any[]>([]);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [sidebarScrollDirection, setSidebarScrollDirection] = useState<"up" | "down">("up");
  const [lastMainScrollY, setLastMainScrollY] = useState(0);
  const [queryNotifications, setQueryNotifications] = useState<any[]>([]);
  const [dismissedAnnouncements, setDismissedAnnouncements] = useState<Set<string>>(new Set());
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const [chatNotifications, setChatNotifications] = useState<ChatNotif[]>([]);
  const [todayBreaks, setTodayBreaks] = useState<Break[]>([]);

  const notifDropdownRef = useRef<HTMLDivElement>(null);
  const mobileNotifDropdownRef = useRef<HTMLDivElement>(null);
  const year = calendarDate.getFullYear();
  const month = calendarDate.getMonth();

  useEffect(() => {
    // We rely on workspace context for active module now.
    // The workspace context can restore from local storage if needed.
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      // Classic fix: if the element was removed from the DOM during the click (common in React),
      // document.body.contains(e.target) will be false. We should NOT close the dropdown in this case.
      if (e.target && !document.body.contains(e.target as Node)) return;

      const insideDesktop = notifDropdownRef.current && notifDropdownRef.current.contains(e.target as Node);
      const insideMobile = mobileNotifDropdownRef.current && mobileNotifDropdownRef.current.contains(e.target as Node);

      if (!insideDesktop && !insideMobile)
        setShowNotifDropdown(false);
    };
    // Use capture phase (true) to ensure this runs before React event handlers might remove the target element
    document.addEventListener("mousedown", handler, true);
    return () => document.removeEventListener("mousedown", handler, true);
  }, []);

  useEffect(() => {
    if (!user) return;
    return onSnapshot(
      query(collection(db, "notifications"), where("toUid", "==", user.uid)),
      snap => {
        const docs = snap.docs
          .map(d => ({ id: d.id, ...d.data() } as any))
          .filter(n => n.deletedByEmployee !== true) // Filter out deleted
          .sort((a, b) => (b.timestamp?.toMillis?.() || 0) - (a.timestamp?.toMillis?.() || 0));
        setChatNotifications(docs.slice(0, 50));
      }
    );
  }, [user]);

  useEffect(() => {
    if (!user) return;
    return onSnapshot(
      query(collection(db, "messages"), where("companyId", "==", userData?.companyId || ""), orderBy("createdAt", "desc")),
      (snap) => {
        setMessages(snap.docs.map(d => d.data().text));
        setAnnouncements(snap.docs.map(d => ({ id: d.id, text: d.data().text })));
      }
    );
  }, [user]);

  useEffect(() => {
    return onSnapshot(query(collection(db, "projects"), orderBy("createdAt", "desc")),
      snap => setProjects(snap.docs.map(d => ({ id: d.id, ...d.data() }))));
  }, []);

  useEffect(() => {
    if (!user || loading) return;
    const dateStr = getTodayDateStr();
    const unsub = onSnapshot(doc(db, "attendance", `${user.uid}_${dateStr}`), (snap) => {
      if (snap.exists()) {
        const data = snap.data();
        setAttendance(data);
        if (data?.profilePhoto) setProfilePhoto(data.profilePhoto);
      } else {
        setAttendance(null);
      }
    });
    return () => unsub();
  }, [user, loading]);

  useEffect(() => {
    if (!user) return;
    const dateStr = getTodayDateStr();
    const attRef = doc(db, "attendance", `${user.uid}_${dateStr}`);
    return onSnapshot(attRef, (snap) => {
      if (snap.exists()) setTodayBreaks(snap.data().breaks || []);
      else setTodayBreaks([]);
    });
  }, [user]);

  const activeBreak = getActiveBreak(todayBreaks);

  useEffect(() => {
    if (!attendance?.sessions?.length) return;
    const calc = () => {
      let s = 0;
      attendance.sessions.forEach((sess: any) => {
        if (!sess.checkIn) return;
        const checkInDate = sess.checkIn.toDate();
        const shiftStart = new Date(checkInDate); shiftStart.setHours(10, 0, 0, 0);
        const shiftEnd = new Date(checkInDate); shiftEnd.setHours(19, 0, 0, 0);

        let ci = Math.max(checkInDate.getTime(), shiftStart.getTime());
        const now = new Date();

        let co = sess.checkOut ? sess.checkOut.toDate().getTime() : Math.min(now.getTime(), shiftEnd.getTime());
        if (activeBreak?.startTime && !sess.checkOut) co = Math.min(activeBreak.startTime.toDate().getTime(), shiftEnd.getTime());

        co = Math.min(co, shiftEnd.getTime());

        if (co > ci) {
          let sessionSeconds = Math.floor((co - ci) / 1000);
          const totalBreakSeconds = todayBreaks.reduce((acc: number, b: Break) => {
            if (!b.startTime) return acc;
            const start = b.startTime.toDate().getTime();
            const end = b.endTime ? b.endTime.toDate().getTime() : activeBreak?.startTime ? activeBreak.startTime.toDate().getTime() : start;
            return acc + Math.max(0, Math.floor((end - start) / 1000));
          }, 0);
          sessionSeconds -= totalBreakSeconds;
          s += Math.max(0, sessionSeconds);
        }
      });
      setTotalSeconds(s);
    };
    calc();
    const last = attendance.sessions.at(-1);
    if (last && !last.checkOut) {
      const iv = setInterval(calc, 1000);
      return () => clearInterval(iv);
    }
  }, [attendance, todayBreaks, activeBreak]);



  useEffect(() => {
    try {
      const raw = localStorage.getItem("tgy_dismissed_announcements");
      if (raw) setDismissedAnnouncements(new Set(JSON.parse(raw)));
    } catch { }
  }, []);

  useEffect(() => {
    getDocs(query(collection(db, "users"), where("companyId", "==", userData?.companyId || ""))).then(snap => {
      setUsers(snap.docs.map(d => ({ uid: d.id, ...(d.data() as any) })));
    });
  }, []);

  useEffect(() => {
    if (!user) return;
    return onSnapshot(doc(db, "users", user.uid), snap => {
      if (snap.exists() && snap.data().profilePhoto) setProfilePhoto(snap.data().profilePhoto);
    });
  }, [user]);

  useEffect(() => {
    if (!user) return;
    return onSnapshot(
      query(collection(db, "leaveRequests"), where("uid", "==", user.uid), orderBy("createdAt", "desc")),
      snap => setLeaveRequests(
        snap.docs
          .map(d => ({ id: d.id, ...(d.data() as any) }))
          .filter(l => l.deletedByEmployee !== true)
      ));
  }, [user]);

  useEffect(() => {
    if (!user) return;
    return onSnapshot(
      query(
        collection(db, "employeeQueries"),
        where("employeeId", "==", user.uid),
        orderBy("createdAt", "desc")
      ),
      snap => setQueryNotifications(
        snap.docs
          .map(d => ({ id: d.id, ...d.data() } as any))
          .filter(q => q.deletedByEmployee !== true)
      ));
  }, [user]);

  if (loading || !user) return null;

  const sessions = attendance?.sessions || [];
  const lastSession = sessions.at(-1);
  const isCheckedIn = lastSession && !lastSession.checkOut;

  const unreadLeave = leaveRequests.filter(l => (l.status === "Approved" || l.status === "Rejected") && !l.notificationRead);
  const readLeave = leaveRequests.filter(l => (l.status === "Approved" || l.status === "Rejected") && l.notificationRead);

  const unreadQuery = queryNotifications.filter(q => q.employeeUnread === true);
  const readQuery = queryNotifications.filter(q => q.employeeUnread === false);

  const unreadChat = chatNotifications.filter(c => !c.read);
  const readChat = chatNotifications.filter(c => c.read);

  const unreadAnnouncements = announcements.filter(a => !dismissedAnnouncements.has(a.id));
  const readAnnouncements = announcements.filter(a => dismissedAnnouncements.has(a.id));

  const totalNotifications = unreadLeave.length + unreadQuery.length + unreadChat.length + unreadAnnouncements.length;

  const getMonthlyAttendanceSummary = () => {
    if (!attendance?.history) return { present: 0, absent: 0, total: 0, percentage: 0 };
    const cm = attendance.history.filter((d: any) => { const rd = new Date(d.date); return rd.getMonth() === month && rd.getFullYear() === year; });
    const present = cm.filter((d: any) => d.status === "present").length;
    const absent = cm.filter((d: any) => d.status === "absent").length;
    const total = cm.length;
    return { present, absent, total, percentage: total > 0 ? Math.round((present / total) * 100) : 0 };
  };
  const monthlyStats = getMonthlyAttendanceSummary();

  const handleSaveUpdate = async () => {
    if (!task && !notes) { setMsg("Please add task or notes"); return; }
    try {
      setSaving(true); setMsg("");
      await saveDailyUpdate(user.uid, task, notes);
      setMsg("✅ Update saved"); setTask(""); setNotes("");
    } catch { setMsg("❌ Failed to save"); }
    finally { setSaving(false); }
  };

  const handleSubmitLeave = async () => {
    if (!fromDate || !toDate || !leaveReason.trim()) { setLeaveMsg("Please fill all fields"); return; }
    if (new Date(fromDate) > new Date(toDate)) { setLeaveMsg("End date must be after start date"); return; }
    try {
      setSubmitting(true); setLeaveMsg("");
      await addDoc(collection(db, "leaveRequests"), {
        uid: user.uid, userName: user.email?.split("@")[0] || "Unknown",
        userEmail: user.email || "", userPhoto: profilePhoto || "",
        leaveType, fromDate, toDate, reason: leaveReason.trim(),
        status: "Pending", notificationRead: false, createdAt: serverTimestamp(),
      });

      try {
        const adminsSnapshot = await getDocs(query(collection(db, "users"), where("accountType", "==", "ADMIN")));
        const adminsData = adminsSnapshot.docs.map(d => ({ id: d.id, ...(d.data() as any) }));
        for (const admin of adminsData) {
          if (admin.email) {
            triggerEmailNotification(
              admin.id,
              `New Leave Request: ${user.email?.split("@")[0] || "Employee"}`,
              `A new leave request has been submitted by ${user.email}:\n\nType: ${leaveType}\nFrom: ${fromDate}\nTo: ${toDate}\nReason: ${leaveReason.trim()}\n\nPlease review it in the Admin Dashboard.`
            );
          }
          triggerWhatsAppNotification(admin.id, `*New Leave Request: ${user.email?.split("@")[0] || "Employee"}*\n\nType: ${leaveType}\nFrom: ${fromDate}\nTo: ${toDate}\nReason: ${leaveReason.trim()}\n\nPlease review it in the Admin Dashboard.`);
        }
      } catch (err) {
        console.error("Failed to send admin email/whatsapp", err);
      }

      setLeaveMsg("✅ Request submitted");
      setFromDate(""); setToDate(""); setLeaveReason(""); setLeaveType("casual");
      setTimeout(() => setLeaveMsg(""), 2000);
    } catch (error: any) { setLeaveMsg(`❌ ${error.message}`); }
    finally { setSubmitting(false); }
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { alert("File size must be less than 5MB"); return; }
    if (!file.type.startsWith("image/")) { alert("Please select an image file"); return; }
    try {
      setUploading(true);
      const snap = await uploadBytes(ref(storage, `companies/${userData?.companyId}/profilePhotos/${user.uid}/${Date.now()}_${file.name}`), file);
      const url = await getDownloadURL(snap.ref);
      await setDoc(doc(db, "users", user.uid), { profilePhoto: url }, { merge: true });
      setProfilePhoto(url); alert("Profile photo updated successfully!");
    } catch (error) { console.error("Upload failed:", error); alert("Failed to upload photo. Please try again."); }
    finally { setUploading(false); }
  };

  const handleSubmitQuery = async () => {
    if (!querySubject.trim() || !queryMessage.trim()) { setQueryMsg("Please fill all fields"); return; }
    try {
      setQuerySubmitting(true); setQueryMsg("");
      await addDoc(collection(db, "employeeQueries"), {
        employeeId: user.uid, employeeName: user.email?.split("@")[0] || "Unknown",
        employeeEmail: user.email || "", subject: querySubject, message: queryMessage,
        status: "pending", adminReply: "", employeeUnread: false, adminUnread: true, createdAt: serverTimestamp(),
      });
      setQueryMsg("✅ Query submitted successfully"); setQuerySubject(""); setQueryMessage("");

      // Notify admins
      try {
        const adminsSnapshot = await getDocs(query(collection(db, "users"), where("accountType", "==", "ADMIN")));
        const adminsData = adminsSnapshot.docs.map(d => ({ id: d.id, ...(d.data() as any) }));
        for (const admin of adminsData) {
          if (admin.email) {
            triggerEmailNotification(
              admin.id,
              `New HR Request: ${querySubject}`,
              `An employee (${user.email}) has submitted a new query:\n\nTopic: ${querySubject}\nMessage:\n${queryMessage}\n\nPlease review and reply from the Admin Dashboard.`
            );
          }
        }
      } catch (err) { console.error("Failed to notify admins of query", err); }

    } catch (error) { setQueryMsg("❌ Failed to submit query"); console.error(error); }
    finally { setQuerySubmitting(false); }
  };

  const markNotificationAsRead = async (id: string) => { try { await updateDoc(doc(db, "leaveRequests", id), { notificationRead: true }); } catch (e) { console.error(e); } };
  const markQueryNotificationAsRead = async (id: string) => { try { await updateDoc(doc(db, "employeeQueries", id), { employeeUnread: false }); } catch (e) { console.error(e); } };
  const markChatNotificationAsRead = async (id: string) => { try { await updateDoc(doc(db, "notifications", id), { read: true }); } catch (e) { console.error(e); } };

  const markAnnouncementRead = (id: string) => {
    const newSet = new Set(dismissedAnnouncements);
    newSet.add(id);
    setDismissedAnnouncements(newSet);
    localStorage.setItem("tgy_dismissed_announcements", JSON.stringify(Array.from(newSet)));
  };

  const markAllNotificationsRead = async () => {
    const batch = writeBatch(db);
    unreadLeave.forEach(l => batch.update(doc(db, "leaveRequests", l.id), { notificationRead: true }));
    unreadQuery.forEach(q => batch.update(doc(db, "employeeQueries", q.id), { employeeUnread: false }));
    unreadChat.forEach(c => batch.update(doc(db, "notifications", c.id), { read: true }));

    const newSet = new Set(dismissedAnnouncements);
    unreadAnnouncements.forEach(a => newSet.add(a.id));
    setDismissedAnnouncements(newSet);
    localStorage.setItem("tgy_dismissed_announcements", JSON.stringify(Array.from(newSet)));

    await batch.commit();
  };

  const handleDeleteNotification = (id: string, type: string) => {
    if (type === "announcement") {
      const newSet = new Set(dismissedAnnouncements);
      newSet.add(id);
      setDismissedAnnouncements(newSet);
      localStorage.setItem("tgy_dismissed_announcements", JSON.stringify(Array.from(newSet)));
    }
  };

  const formatTimer = (seconds: number) => {
    const h = Math.floor(seconds / 3600), m = Math.floor((seconds % 3600) / 60), s = seconds % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const getGeoLocation = async (): Promise<{ lat: number, lng: number } | null> => {
    return new Promise((resolve) => {
      if (!navigator.geolocation) return resolve(null);
      navigator.geolocation.getCurrentPosition(
        (pos) => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        () => resolve(null),
        { timeout: 5000, enableHighAccuracy: true }
      );
    });
  };

  const doCheckIn = async () => {
    setBusy(true);
    const loc = await getGeoLocation();
    await checkIn(user.uid, loc, null);
    setBusy(false);
  };

  const doCheckOut = async () => {
    setBusy(true);
    const loc = await getGeoLocation();
    await checkOut(user.uid, loc, null);
    setBusy(false);
  };
  const handleSetLeaveType = (v: LeaveType) => setLeaveType(v);

  const todayMD = new Date().toISOString().slice(5, 10);
  const todayBirthdayCount = users.filter(u => {
    const bday = u.dateOfBirth || u.birthDate;
    return bday && bday.slice(5, 10) === todayMD;
  }).length;

  // ── ✅ NEW: open MeetChat overlay (called from dashboard card + navbar button)
  const openMeetChat = () => { window.open("/meet", "_blank"); };
  const closeMeetChat = () => { changeView("dashboard"); setChatTargetUid(null); };

  const openChatWith = (uid: string) => {
    window.open(`/meet?uid=${uid}`, "_blank");
  };

  return (
    <>
      <div className="space-y-3 p-4">
            {activeView === "dashboard" && (
              <DashboardView
                user={user}
                isCheckedIn={!!isCheckedIn}
                onlineMinutes={Math.floor(totalSeconds / 60)}
                attendance={attendance}
                sessions={sessions}
                formatTotal={formatTotal}
                formatTime={formatTime}
                handleSaveUpdate={handleSaveUpdate}
                saving={saving}
                msg={msg}
                leaveType={leaveType}
                setLeaveType={handleSetLeaveType}
                fromDate={fromDate}
                setFromDate={setFromDate}
                toDate={toDate}
                setToDate={setToDate}
                leaveReason={leaveReason}
                setLeaveReason={setLeaveReason}
                handleSubmitLeave={handleSubmitLeave}
                submitting={submitting}
                leaveMsg={leaveMsg}
                totalSeconds={totalSeconds}
                onGoToChat={(_chatId) => openMeetChat()}
                // ✅ NEW: wired to open the overlay
                onOpenMeetChat={openMeetChat}
                announcements={announcements}
              />
            )}
            {activeView === "attendance" && <EmployeeAttendanceView />}
            {activeView === "daily-sheet" && <DailySheetView />}
            {activeView === "work-update" && <WorkUpdateView />}
            {activeView === "projects" && <ProjectManagement user={{ ...user, ...userData }} projects={projects} users={users} setSidebarCollapsed={setSidebarCollapsed} />}
            {activeView === "notifications" && (
              <UnifiedNotificationsView
                chatNotifications={chatNotifications}
                markChatNotificationAsRead={markChatNotificationAsRead}
                leaveNotifications={leaveRequests}
                markNotificationAsRead={markNotificationAsRead}
                announcements={announcements.filter(a => !dismissedAnnouncements.has(a.id))}
                markAnnouncementRead={markAnnouncementRead}
                queryNotifications={queryNotifications}
                markQueryNotificationAsRead={markQueryNotificationAsRead}
                onDeleteNotification={handleDeleteNotification}
                onClose={() => changeView("dashboard")}
              />
            )}
            {activeView === "holidays" && <HolidaysView holidays={holidays} />}
            {activeView === "leave-history" && <LeaveHistoryView leaveRequests={leaveRequests} />}
            {activeView === "directory" && <EmployeeDirectoryView />}
            {activeView === "appraisals" && <AppraisalView user={user} />}
            {activeView === "jobs" && <JobsView />}
            {activeView === "org-chart" && <OrgChartView />}
            {activeView === "policies" && <CompanyPoliciesView />}
            {activeView === "feedback" && <FeedbackView user={user} />}
            {activeView === "enhanced-leave" && <EnhancedLeaveView user={user} />}
            {activeView === "expenses" && <ExpenseView user={user} />}
            {activeView === "purchase-requests" && <PurchaseRequestsView user={user} />}
            {activeView === "advance-salary" && <AdvanceSalaryView user={user} />}
            {activeView === "regularization" && <RegularizationView user={{ ...user, ...userData }} />}
            {activeView === "documents" && <DocumentVaultView />}
            {activeView === "live-docs" && <DocumentEditor />}
            {activeView === "ai-chat" && <AIChatBot />}
            {activeView === "profile" && <EnhancedProfileView />}
            {activeView === "help" && <HelpView />}

            {activeView === "tasks" && <EmployeeTasksView user={{ ...user, ...userData }} />}
            {activeView === "team" && <TeamTasksView user={{ ...user, ...userData }} />}
            {activeView === "reports" && <ReportsView user={user} attendance={attendance} />}
            {activeView === "settings" && <SettingsView user={user} />}
            {activeView === "payslips" && <Payslips />}
          </div>


      {/* ── CALENDAR MODAL ── */}
      <CalendarModal
        showCalendar={showCalendar}
        setShowCalendar={setShowCalendar}
        calendarDate={calendarDate}
        setCalendarDate={setCalendarDate}
        holidays={holidays}
        isSunday={isSunday}
        isSecondSaturday={isSecondSaturday}
        isFourthSaturday={isFourthSaturday}
        isFifthSaturday={isFifthSaturday}
        isHoliday={isHoliday}
        onWishEmployee={openChatWith}
      />

      {showAttendanceSummary && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowAttendanceSummary(false)}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-5" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-slate-900">📊 Monthly Summary</h3>
              <button onClick={() => setShowAttendanceSummary(false)} className="text-gray-700 hover:text-gray-900">×</button>
            </div>
            <p className="text-slate-600 mb-4 text-sm">{calendarDate.toLocaleDateString("en-IN", { month: "long", year: "numeric" })}</p>
            <div className="space-y-3">
              {[
                { label: "Present Days", value: monthlyStats.present, bg: "bg-green-50", border: "border-green-200", clr: "text-green-700", iconBg: "bg-green-500", icon: "✓" },
                { label: "Absent Days", value: monthlyStats.absent, bg: "bg-red-50", border: "border-red-200", clr: "text-red-700", iconBg: "bg-red-500", icon: "×" },
                { label: "Attendance %", value: `${monthlyStats.percentage}%`, bg: "bg-indigo-50", border: "border-indigo-200", clr: "text-indigo-700", iconBg: "bg-indigo-500", icon: "📈" },
              ].map(s => (
                <div key={s.label} className={`flex justify-between items-center p-3.5 ${s.bg} rounded-xl border-2 ${s.border}`}>
                  <div>
                    <p className={`text-sm font-medium ${s.clr}`}>{s.label}</p>
                    <p className={`text-2xl font-bold ${s.clr}`}>{s.value}</p>
                  </div>
                  <div className={`w-12 h-12 ${s.iconBg} rounded-full flex items-center justify-center text-2xl text-white`}>{s.icon}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}





      <style jsx>{`
        @keyframes shimmer { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
        .animate-shimmer { animation: shimmer 3s infinite; }
      `}</style>

      <IncomingCallListener />
    </>
  );
}

// ── Sub-views ─────────────────────────────────────────────

function ReportsView({ user, attendance }: any) {
  return (
    <div className="space-y-4">
      <div className="bg-white rounded-xl shadow-lg p-5">
        <h2 className="text-xl font-bold mb-3">Performance Reports</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: "Total Hours", value: "156h", from: "from-blue-500", to: "to-blue-600" },
            { label: "Tasks Completed", value: "42", from: "from-green-500", to: "to-green-600" },
            { label: "Attendance", value: "95%", from: "from-purple-500", to: "to-purple-600" },
          ].map(s => (
            <div key={s.label} className={`p-5 bg-linear-to-br ${s.from} ${s.to} rounded-xl text-white`}>
              <h3 className="text-xs font-medium mb-1">{s.label}</h3>
              <p className="text-3xl font-bold">{s.value}</p>
              <p className="text-xs mt-1">This Month</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}