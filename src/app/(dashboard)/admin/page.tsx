"use client";
// Triggering re-compile to resolve Turbopack error

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import AdminQueriesView from "./AdminQueriesView";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  deleteDoc,
  addDoc,
  setDoc,
  serverTimestamp,
  query,
  where,
  orderBy,
  onSnapshot,
  limit,
} from "firebase/firestore";
import { db, auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import { exportMonthlyAttendance } from "@/lib/excel/exportMonthlyAttendance";
import { useWorkspace } from "@/context/WorkspaceContext";
import ProjectManagement from "./ProjectManagement";
import type { AttendanceType } from "@/types/attendance";
import MeetView from "@/components/MeetView";
import IncomingCallListener from "@/components/IncomingCallListener";
import { createUserWithEmailAndPassword } from "firebase/auth";
import EmployeeDetails from "./employeedetails";
import LeaveRequests from "./leaverequests";
import MonthlyReport from "./monthlyreport";
import Dashboard from "./dashboard";
import EmployeesView from "./employees";
import CalendarView from "./calendar";
import MessagesView from "./meassages";
import MeetChatApp from "@/components/MeetChatAppUpdated";
import AccountsDashboard from "./Accounts/AccountsDashboard";
import AdminBreakView from "@/components/AdminBreakView";
import AdminDailySheetsView from "./AdminDailySheetsView";
import AdminRegularizationRequestsView from "./AdminRegularizationRequestsView";
import ApprovalCenter from "./ApprovalCenter";
import AdminExpenseView from "./AdminExpenseView";
import ShiftManagement from "./ShiftManagement";
import LeadsView from "./LeadsView";
import InvoicesView from "./InvoicesView";
import ITAssetsView from "./it-assets/page";
import AIInsightsView from "./AIInsightsView";
import DepartmentAnalytics from "./DepartmentAnalytics";
import AdminSettingsView from "./AdminSettingsView";
import AdminAppraisalView from "./AdminAppraisalView";
import AdminJobsView from "./AdminJobsView";
import CompanyPoliciesView from "../employee/views/CompanyPoliciesView";
import FeedbackView from "../employee/views/FeedbackView";
import { Employee } from "@/types/Employee";
import type { Session } from "@/types/Employee";
import { EmployeeRow } from "@/types/EmployeeRow";
import { View } from "@/types/View";
import { updateEmployeeData } from "@/lib/employeeSync";
import AdminNotificationBell from "./AdminNotificationBell";
import Image from "next/image";
import { checkIn, checkOut, getTodayAttendance } from "@/lib/attendance";
import { getActiveBreak, getTodayDateStr, type Break } from "@/lib/breakTracking";
import NavbarBreakStatus from "@/components/NavbarBreakStatus";
import UnifiedApprovalCenter from "./UnifiedApprovalCenter";
import ProductivityReportsView from "./ProductivityReportsView";
import AdminBudgetTracking from "./AdminBudgetTracking";
import ProjectGanttChart from "./ProjectGanttChart";
import ProjectMilestonesView from "./ProjectMilestonesView";
import AdminProjectCostingView from "./AdminProjectCostingView";
import AdminDocumentOCR from "./AdminDocumentOCR";
import RecruitmentView from "./RecruitmentView";
import OnboardingView from "./OnboardingView";
import OffboardingView from "./OffboardingView";

/* ================= TYPES ================= */
type User = {
  uid: string;
  name: string;
  email: string;
  designation: string;
  accountType: string;
  salary?: number;
};

type Message = {
  id: string;
  text: string;
};

type LeaveRequest = {
  id: string;
  uid: string;
  userName: string;
  userEmail: string;
  leaveType: "Casual" | "Sick" | "LOP";
  fromDate: string;
  toDate: string;
  reason: string;
  status: "Pending" | "Approved" | "Rejected";
  createdAt: any;
};

const DECLARED_HOLIDAYS: Record<string, { title: string }> = {
  "2026-01-01": { title: "New Year" },
  "2026-01-13": { title: "Bhogi" },
  "2026-01-14": { title: "Pongal" },
  "2026-03-04": { title: "Holi" },
  "2026-03-19": { title: "Ugadi" },
  "2026-06-26": { title: "Muharram" },
  "2026-08-28": { title: "Raksha Bandan" },
  "2026-09-04": { title: "Janmastami" },
  "2026-09-14": { title: "Ganesh Chaturthi" },
  "2026-10-02": { title: "Gandhi Jayanthi" },
  "2026-10-20": { title: "Dussehra" },
  "2026-11-09": { title: "Diwali" },
  "2026-12-25": { title: "Christmas" },
};

/* ================= HELPERS ================= */
const formatTime = (ts: any) =>
  ts
    ? ts.toDate().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    : "--";

const formatTotal = (m?: number): string => {
  const minutes = m ?? 0;
  const h = Math.floor(minutes / 60);
  const min = minutes % 60;
  if (h === 0 && min === 0) return "0m";
  return h ? `${h}h ${min}m` : `${min}m`;
};

const calculateTotalMinutes = (sessions: Session[], settings?: any) => {
  let total = 0;
  
  const startHour = parseInt(settings?.attendance?.shiftStartTime?.split(':')[0] || "10", 10);
  const startMin = parseInt(settings?.attendance?.shiftStartTime?.split(':')[1] || "0", 10);
  const endHour = parseInt(settings?.attendance?.shiftEndTime?.split(':')[0] || "19", 10);
  const endMin = parseInt(settings?.attendance?.shiftEndTime?.split(':')[1] || "0", 10);

  for (const s of sessions) {
    if (!s?.checkIn) continue;
    const start = s.checkIn?.toDate
      ? s.checkIn.toDate()
      : new Date(s.checkIn);
    const end = s.checkOut
      ? (s.checkOut?.toDate
        ? s.checkOut.toDate()
        : new Date(s.checkOut))
      : new Date();

    const boundaryStart = new Date(start);
    boundaryStart.setHours(startHour, startMin, 0, 0);

    const boundaryEnd = new Date(start);
    boundaryEnd.setHours(endHour, endMin, 0, 0);

    const effectiveStart = new Date(Math.max(start.getTime(), boundaryStart.getTime()));
    const effectiveEnd = new Date(Math.min(end.getTime(), boundaryEnd.getTime()));

    if (effectiveEnd > effectiveStart) {
      total += Math.floor((effectiveEnd.getTime() - effectiveStart.getTime()) / 60000);
    }
  }
  return total;
};

const attendanceStyle: Record<AttendanceType, string> = {
  P: "bg-emerald-100 text-emerald-700 border-emerald-200",
  A: "bg-rose-100 text-rose-700 border-rose-200",
  L: "bg-amber-100 text-amber-700 border-amber-200",
  SL: "bg-sky-100 text-sky-700 border-sky-200",
  LOP: "bg-violet-100 text-violet-700 border-violet-200",
  H: "bg-slate-100 text-slate-600 border-slate-200",
};

const ATTENDANCE_ORDER: AttendanceType[] = ["P", "A", "LOP", "SL"];

const nextStatus = (current: AttendanceType): AttendanceType => {
  if (current === "H") return "H";
  const idx = ATTENDANCE_ORDER.indexOf(current);
  return ATTENDANCE_ORDER[(idx + 1) % ATTENDANCE_ORDER.length];
};

const getAutoStatus = ({
  uid,
  dateStr,
  sessionsByDate,
  isHolidayDay,
}: {
  uid: string;
  dateStr: string;
  sessionsByDate: Record<string, string[]>;
  isHolidayDay: boolean;
}): AttendanceType => {
  if (isHolidayDay) return "H";
  if (sessionsByDate[`${uid}_${dateStr}`]) return "P";
  return "A";
};

/* ================= COMPONENT ================= */
export default function AdminPage() {
  const [selectedDashboardRow, setSelectedDashboardRow] = useState<EmployeeRow | null>(null);
  const [editedUser, setEditedUser] = useState<Employee | null>(null);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const { user, loading, userData, companyId: authCompanyId } = useAuth();
  const { companyData } = useWorkspace();
  const router = useRouter();
  const [showMeet, setShowMeet] = useState(false);
  const [openExcel, setOpenExcel] = useState(false);
  const [showAddUser, setShowAddUser] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const [holidays, setHolidays] = useState<any[]>([]);

  // form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [designation, setDesignation] = useState("Software Engineer");
  const [accountType, setAccountType] = useState<"EMPLOYEE" | "ADMIN" | "HR" | "BUSINESSOWNER">("EMPLOYEE");
  const [role, setRole] = useState<"employee" | "lead">("employee");
  const [department, setDepartment] = useState("Frontend Team");
  const [msg, setMsg] = useState("");
  const [creatingUser, setCreatingUser] = useState(false);

  const [extraCols, setExtraCols] = useState<Record<string, string[]>>({});
  const [extraData, setExtraData] = useState<Record<string, Record<string, string>>>({});
  const [isEditing, setIsEditing] = useState(false);

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [calendarDate, setCalendarDate] = useState(new Date());
  const [monthlyDate, setMonthlyDate] = useState(new Date());
  const [monthlyAttendance, setMonthlyAttendance] = useState<Record<string, Record<string, AttendanceType>>>({});
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<"ALL" | "ONLINE" | "OFFLINE">("ALL");

  const monthYear = {
    year: monthlyDate.getFullYear(),
    month: monthlyDate.getMonth(),
  };

  const [queryCount, setQueryCount] = useState(0);
  const [chatNotifications, setChatNotifications] = useState<any[]>([]);
  const [adminAttendance, setAdminAttendance] = useState<any>(null);
  const [busyAttendance, setBusyAttendance] = useState(false);
  const [totalSeconds, setTotalSeconds] = useState<number>(0);
  const [todayBreaks, setTodayBreaks] = useState<Break[]>([]);

  useEffect(() => {
    if (!user?.uid) return;
    const q = query(
      collection(db, "notifications"),
      where("toUid", "==", user.uid),
      where("read", "==", false)
    );
    const unsub = onSnapshot(q, (snap) => {
      setChatNotifications(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, [user]);

  useEffect(() => {
    const q = query(
      collection(db, "employeeQueries"),
      where("adminUnread", "==", true)
    );
    const unsub = onSnapshot(q, (snapshot) => {
      setQueryCount(snapshot.size);
    });
    return () => unsub();
  }, []);

  const monthKey = `${monthYear.year}-${String(monthYear.month + 1).padStart(2, "0")}`;

  useEffect(() => {
    const savedCols = localStorage.getItem("extraCols");
    const savedData = localStorage.getItem("extraData");
    if (savedCols) setExtraCols(JSON.parse(savedCols));
    if (savedData) setExtraData(JSON.parse(savedData));
  }, []);

  useEffect(() => {
    localStorage.setItem("extraCols", JSON.stringify(extraCols));
    localStorage.setItem("extraData", JSON.stringify(extraData));
  }, [extraCols, extraData]);

  useEffect(() => {
    if (selectedEmployee) setEditedUser(selectedEmployee);
  }, [selectedEmployee]);

  useEffect(() => {
    const loadMonthlyAttendance = async () => {
      const ref = doc(db, "monthlyAttendance", monthKey);
      const snap = await getDoc(ref);
      if (snap.exists()) {
        setMonthlyAttendance(snap.data() as any);
      } else {
        setMonthlyAttendance({});
      }
    };
    loadMonthlyAttendance();
  }, [monthKey]);

  const { activeModule: viewRaw, setActiveModule: setView } = useWorkspace();
  const view = viewRaw as View;
  const [rows, setRows] = useState<EmployeeRow[]>([]);
  const [users, setUsers] = useState<Employee[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>([]);
  const [newMsg, setNewMsg] = useState("");
  const [busy, setBusy] = useState(true);
  const [projects, setProjects] = useState<any[]>([]);

  const handleSaveEmployee = async () => {
    if (!editedUser) return;
    await updateEmployeeData({
      userId: editedUser.id,
      updates: editedUser,
      updatedBy: user!.uid,
      role: userData?.accountType || "ADMIN",
    });
    setSelectedEmployee({ ...editedUser });
    setIsEditing(false);
    alert("Employee details updated successfully!");
  };

  useEffect(() => {
    if (loading || !user) return;
    const projectsQuery = query(collection(db, "projects"), orderBy("createdAt", "desc"));
    const unsubProjects = onSnapshot(projectsQuery, (snap) => {
      setProjects(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => unsubProjects();
  }, [loading, user]);

  const loadDashboard = async (selectedDate?: string) => {
    if (!userData?.companyId) return;
    setBusy(true);
    const nowLocal = new Date();
    const localDateStr = `${nowLocal.getFullYear()}-${String(nowLocal.getMonth() + 1).padStart(2, "0")}-${String(nowLocal.getDate()).padStart(2, "0")}`;
    const targetDate = selectedDate || localDateStr;
    const usersQuery = query(collection(db, "users"), where("companyId", "==", userData?.companyId || ""));
    const usersSnap = await getDocs(usersQuery);
    const rowsData: EmployeeRow[] = [];

    for (const u of usersSnap.docs) {
      const uid = u.id;
      const userData = u.data();
      let attendanceSnap = await getDoc(doc(db, "attendance", `${uid}_${targetDate}`));
      let sessions: Session[] = attendanceSnap.exists()
        ? attendanceSnap.data().sessions || []
        : [];

      const isOnline = userData.status === "ONLINE";

      if (isOnline && (!sessions.length || sessions[sessions.length - 1].checkOut)) {
        const q = query(collection(db, "attendance"), where("userId", "==", uid), orderBy("date", "desc"), limit(1));
        const recentSnap = await getDocs(q);
        if (!recentSnap.empty) {
          sessions = recentSnap.docs[0].data().sessions || [];
        }
      }

      const sortedSessions = [...sessions].sort((a, b) => {
        const aTime = a.checkIn?.toDate
          ? a.checkIn.toDate().getTime()
          : new Date(a.checkIn).getTime();
        const bTime = b.checkIn?.toDate
          ? b.checkIn.toDate().getTime()
          : new Date(b.checkIn).getTime();
        return aTime - bTime;
      });

      const morningCheckIn = sortedSessions.length > 0 ? sortedSessions[0].checkIn : null;
      const updateSnap = await getDoc(doc(db, "dailyUpdates", `${uid}_${targetDate}`));
      const id = u.id;

      rowsData.push({
        id,
        uid: id,
        name: userData.name,
        email: userData.email,
        profilePhoto: userData.profilePhoto || "",
        sessions: sortedSessions,
        morningCheckIn,
        status: isOnline ? "ONLINE" : "OFFLINE",
        totalMinutes: calculateTotalMinutes(sortedSessions),
        task: updateSnap.exists() ? updateSnap.data().currentTask : "—",
      });
    }

    setRows(rowsData);
    setBusy(false);
  };

  const loadUsers = async () => {
    if (!userData?.companyId) return;
    const snap = await getDocs(query(collection(db, "users"), where("companyId", "==", userData.companyId)));
    setUsers(
      snap.docs.map((d) => ({
        id: d.id,
        uid: d.id,
        ...(d.data() as Omit<Employee, "id" | "uid">),
      }))
    );
  };

  const loadMessages = async () => {
    if (!userData?.companyId) return;
    const snap = await getDocs(query(collection(db, "messages"), where("companyId", "==", userData.companyId)));
    setMessages(snap.docs.map((d) => ({ id: d.id, text: d.data().text })));
  };

  const loadLeaveRequests = async () => {
    if (!userData?.companyId) return;
    const usersSnap = await getDocs(query(collection(db, "users"), where("companyId", "==", userData.companyId)));
    const validUids = new Set(usersSnap.docs.map(d => d.id));
    
    const snap = await getDocs(
      query(collection(db, "leaveRequests"), orderBy("createdAt", "desc"))
    );
    setLeaveRequests(
      snap.docs
        .map((d) => ({ id: d.id, ...(d.data() as any) }))
        .filter((req: any) => validUids.has(req.uid))
    );
  };

  const loadAdminAttendance = async () => {
    if (!user) return;
    const data = await getTodayAttendance(user.uid);
    setAdminAttendance(data);
  };

  useEffect(() => {
    if (!loading && user) loadAdminAttendance();
  }, [loading, user]);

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
    if (!adminAttendance?.sessions?.length) return;
    const calc = () => {
      let s = 0;
      adminAttendance.sessions.forEach((sess: any) => {
        const ci = sess.checkIn?.toDate()?.getTime();
        if (!ci) return;
        const now = new Date();
        const endHour = parseInt(companyData?.settings?.attendance?.shiftEndTime?.split(':')[0] || "19", 10);
        const endMin = parseInt(companyData?.settings?.attendance?.shiftEndTime?.split(':')[1] || "0", 10);
        const shiftEnd = new Date(); shiftEnd.setHours(endHour, endMin, 0, 0);
        let co = sess.checkOut ? sess.checkOut.toDate().getTime() : Math.min(now.getTime(), shiftEnd.getTime());
        if (activeBreak?.startTime && !sess.checkOut) co = activeBreak.startTime.toDate().getTime();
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
    const last = adminAttendance.sessions.at(-1);
    if (last && !last.checkOut) {
      const iv = setInterval(calc, 1000);
      return () => clearInterval(iv);
    }
  }, [adminAttendance, todayBreaks, activeBreak, companyData]);

  useEffect(() => {
    if (loading || !user || !userData?.companyId) return;
    loadDashboard();
    loadUsers();
    loadMessages();
    loadLeaveRequests();
  }, [loading, user, userData?.companyId]);

  const doCheckIn = async () => { if (!user) return; setBusyAttendance(true); await checkIn(user.uid); await loadAdminAttendance(); setBusyAttendance(false); };
  const doCheckOut = async () => { if (!user) return; setBusyAttendance(true); await checkOut(user.uid); await loadAdminAttendance(); setBusyAttendance(false); };

  const formatTimer = (seconds: number) => {
    const h = Math.floor(seconds / 3600), m = Math.floor((seconds % 3600) / 60), s = seconds % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  /* ================= ACTIONS ================= */
  const sendMessage = async () => {
    if (!newMsg.trim()) return;
    await addDoc(collection(db, "messages"), { text: newMsg, createdAt: serverTimestamp(), companyId: userData?.companyId || "" });
    setNewMsg("");
    loadMessages();
  };

  const deleteUser = async (uid: string) => {
    if (!confirm("Delete employee?")) return;
    await deleteDoc(doc(db, "users", uid));
    loadUsers();
    loadDashboard();
  };

  const updateLeaveStatus = async (leaveId: string, status: "Approved" | "Rejected") => {
    await setDoc(
      doc(db, "leaveRequests", leaveId),
      { status, updatedAt: serverTimestamp() },
      { merge: true }
    );
    loadLeaveRequests();
  };

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/login");
  };

  if (loading) return null;

  if (!user)
    return (
      <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-50 to-slate-100">
        <div className="text-center">
          <p className="text-slate-600 font-medium">Not authenticated</p>
        </div>
      </div>
    );

  const year = monthlyDate.getFullYear();
  const month = monthlyDate.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();

  const isSunday = (y: number, m: number, d: number) => new Date(y, m, d).getDay() === 0;
  const isSecondSaturday = (y: number, m: number, d: number) => {
    const date = new Date(y, m, d);
    return date.getDay() === 6 && Math.ceil(d / 7) === 2;
  };
  const isFourthSaturday = (y: number, m: number, d: number) => {
    const date = new Date(y, m, d);
    return date.getDay() === 6 && Math.ceil(d / 7) === 4;
  };
  const isFifthSaturday = (y: number, m: number, d: number) => {
    const date = new Date(y, m, d);
    return date.getDay() === 6 && Math.ceil(d / 7) === 5;
  };
  const isHoliday = (dateStr: string) => DECLARED_HOLIDAYS[dateStr];

  const sessionsByDate: Record<string, string[]> = {};
  rows.forEach((r) => {
    r.sessions.forEach((s) => {
      if (!s.checkIn) return;
      const date = s.checkIn.toDate();
      const dateStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
      const key = `${r.uid}_${dateStr}`;
      if (!sessionsByDate[key]) sessionsByDate[key] = [];
      sessionsByDate[key].push("SESSION");
    });
  });

  const saveMonthlyAttendance = async (uid: string, dateStr: string, status: AttendanceType) => {
    const ref = doc(db, "monthlyAttendance", monthKey);
    await setDoc(ref, { [uid]: { [dateStr]: status }, updatedAt: serverTimestamp() }, { merge: true });
  };

  const filteredRows = rows.filter((r) => {
    const search = searchQuery.toLowerCase();
    const matchesSearch =
      (r.name ?? "").toLowerCase().includes(search) ||
      (r.email ?? "").toLowerCase().includes(search);
    const matchesFilter = filterStatus === "ALL" || r.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const totalEmployees = rows.length;
  const onlineEmployees = rows.filter((r) => r.status === "ONLINE").length;
  const offlineEmployees = rows.filter((r) => r.status === "OFFLINE").length;
  const avgWorkTime =
    rows.length > 0
      ? Math.round(rows.reduce((sum, r) => sum + r.totalMinutes, 0) / rows.length)
      : 0;
  const pendingLeaves = leaveRequests.filter((l) => l.status === "Pending").length;

  const handleAddUser = async () => {
    if (!name.trim() || !email.trim()) {
      setMsg("Please enter name and email.");
      return;
    }
    try {
      setCreatingUser(true);
      setMsg("");
      const companyId = authCompanyId || (userData?.companyId as string | undefined) || "";
      const res = await fetch("/api/create-employee", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim().toLowerCase(),
          designation,
          accountType,
          role,
          department,
          companyId,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to create employee");
      setMsg("✅ Employee created! Login credentials sent to their email.");
      setName(""); setEmail(""); setPassword(""); setDesignation("Software Engineer"); setAccountType("EMPLOYEE"); setRole("employee"); setDepartment("Frontend Team");
      setTimeout(() => { setShowAddUser(false); setMsg(""); }, 2000);
    } catch (error: any) {
      console.error("Add user error:", error);
      setMsg(`❌ ${error.message}`);
    } finally {
      setCreatingUser(false);
    }
  };

  const adminSessions = adminAttendance?.sessions || [];
  const lastAdminSession = adminSessions.at(-1);
  const isCheckedIn = !!(lastAdminSession && !lastAdminSession.checkOut);

  /* ================= UI ================= */
  return (
    <>
      <div className={`px-4 pb-4 pt-2 lg:px-8 lg:pb-8 lg:pt-4 space-y-4`}>



          {view === "dashboard" && (
            <Dashboard
              totalEmployees={totalEmployees}
              onlineEmployees={onlineEmployees}
              offlineEmployees={offlineEmployees}
              avgWorkTime={avgWorkTime}
              rows={filteredRows}
              busy={busy}
              formatTime={formatTime}
              formatTotal={formatTotal}
              setView={(val: any) => setView(val as string)}
              setSelectedEmployee={setSelectedDashboardRow}
            />
          )}

          {view === "profile" && selectedDashboardRow && (
            <EmployeeDetails
              selectedUser={selectedDashboardRow}
              setView={(val: any) => setView(val as string)}
              setSelectedUser={setSelectedDashboardRow}
            />
          )}

          {view === "departments" && (
            <DepartmentAnalytics />
          )}

          {view === "settings" && (
            <AdminSettingsView />
          )}

          {view === "appraisals" && (
            <AdminAppraisalView />
          )}

          {view === "jobs" && (
            <AdminJobsView />
          )}

          {view === "recruitment" && (
            <RecruitmentView user={user} />
          )}

          {view === "onboarding" && (
            <OnboardingView user={user} />
          )}

          {view === "offboarding" && (
            <OffboardingView user={user} />
          )}

          {view === "policies" && (
            <CompanyPoliciesView isAdmin={true} />
          )}

          {view === "feedback" && (
            <FeedbackView isAdmin={true} />
          )}

          {view === "analytics" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-4">Attendance Overview</h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-slate-600">Present</span>
                        <span className="text-sm font-bold text-emerald-600">{onlineEmployees}/{totalEmployees}</span>
                      </div>
                      <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-linear-to-r from-emerald-500 to-green-500 rounded-full transition-all duration-500"
                          style={{ width: `${(onlineEmployees / totalEmployees) * 100}%` }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-slate-600">Offline</span>
                        <span className="text-sm font-bold text-slate-600">{offlineEmployees}/{totalEmployees}</span>
                      </div>
                      <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-linear-to-r from-slate-400 to-slate-500 rounded-full transition-all duration-500"
                          style={{ width: `${(offlineEmployees / totalEmployees) * 100}%` }} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-4">Leave Statistics</h3>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-amber-50 rounded-xl border border-amber-100">
                      <p className="text-2xl font-bold text-amber-600">{leaveRequests.filter((l) => l.status === "Pending").length}</p>
                      <p className="text-xs font-medium text-amber-700 mt-1">Pending</p>
                    </div>
                    <div className="text-center p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                      <p className="text-2xl font-bold text-emerald-600">{leaveRequests.filter((l) => l.status === "Approved").length}</p>
                      <p className="text-xs font-medium text-emerald-700 mt-1">Approved</p>
                    </div>
                    <div className="text-center p-4 bg-rose-50 rounded-xl border border-rose-100">
                      <p className="text-2xl font-bold text-rose-600">{leaveRequests.filter((l) => l.status === "Rejected").length}</p>
                      <p className="text-xs font-medium text-rose-700 mt-1">Rejected</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6">
                <h3 className="text-lg font-bold text-slate-900 mb-6">Top Performers Today</h3>
                <div className="space-y-4">
                  {rows.sort((a, b) => b.totalMinutes - a.totalMinutes).slice(0, 5).map((r, index) => (
                    <div key={r.id} className="flex items-center gap-4 p-4 bg-linear-to-r from-slate-50 to-transparent rounded-xl hover:from-indigo-50 transition-colors">
                      <div className="text-2xl font-bold text-slate-300 w-8">{index + 1}</div>
                      <div className="w-12 h-12 rounded-full bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold shadow-lg">
                        {r.name[0]?.toUpperCase()}
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-slate-900">{r.name}</p>
                        <p className="text-sm text-slate-500">{r.email}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-indigo-600">{formatTotal(r.totalMinutes)}</p>
                        <p className="text-xs text-slate-500">worked today</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {(view === "employees" || view === "profile") && (
            <EmployeesView
              view={view} setView={(val: any) => setView(val as string)} selectedEmployee={selectedEmployee}
              users={users} setSelectedUser={setSelectedEmployee} deleteUser={deleteUser}
              showAddUser={showAddUser} setShowAddUser={setShowAddUser} msg={msg}
              name={name} setName={setName} email={email} setEmail={setEmail}
              designation={designation} setDesignation={setDesignation}
              accountType={accountType} setAccountType={setAccountType}
              role={role} setRole={setRole}
              department={department} setDepartment={setDepartment}
              handleAddUser={handleAddUser} creatingUser={creatingUser}
              formatTime={formatTime} formatTotal={formatTotal}
            />
          )}

          {view === "employeeDetails" && selectedEmployee && (
            <EmployeeDetails selectedUser={selectedEmployee} setView={(val: any) => setView(val as string)} setSelectedUser={setSelectedEmployee} />
          )}

          {view === "messages" && (
            <MessagesView
              view={view} messages={messages} newMsg={newMsg}
              setNewMsg={setNewMsg} sendMessage={sendMessage}
              loadMessages={loadMessages} db={db}
            />
          )}

          {view === "monthlyReport" && (
            <MonthlyReport
              db={db} users={users} monthlyDate={monthlyDate} setMonthlyDate={setMonthlyDate}
              monthlyAttendance={monthlyAttendance} setMonthlyAttendance={setMonthlyAttendance}
              sessionsByDate={sessionsByDate} isHoliday={isHoliday}
              saveMonthlyAttendance={saveMonthlyAttendance} getAutoStatus={getAutoStatus}
              isSunday={isSunday} isSecondSaturday={isSecondSaturday}
              isFourthSaturday={isFourthSaturday} isFifthSaturday={isFifthSaturday}
            />
          )}

          <CalendarView
            showCalendar={showCalendar} setShowCalendar={setShowCalendar}
            calendarDate={calendarDate} setCalendarDate={setCalendarDate}
            isSunday={isSunday} isSecondSaturday={isSecondSaturday}
            isFourthSaturday={isFourthSaturday} isFifthSaturday={isFifthSaturday}
            isHoliday={isHoliday}
          />

          {view === "leaveReport" && <LeaveRequests />}

          {view === "regularization" && <AdminRegularizationRequestsView />}

          {view === "approval-center" && <UnifiedApprovalCenter />}

          {view === "productivity" && <ProductivityReportsView />}

          {view === "budget" && <AdminBudgetTracking />}

          {view === "expenses" && <AdminExpenseView />}

          {view === "shift-management" && <ShiftManagement />}

          {view === "queries" && (
            // @ts-ignore
            <AdminQueriesView user={user} userData={userData} />
          )}

          {/* ── NEW: Break Monitor view ── */}
          {view === "breakMonitor" && (
            <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-6">
              <div className="mb-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-linear-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg">
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Break Monitor</h2>
                  <p className="text-sm text-slate-500">Real-time employee break tracking</p>
                </div>
              </div>
              <AdminBreakView />
            </div>
          )}

          {view === "Project Management" && (
            <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-0 overflow-hidden max-w-full flex-1 flex flex-col min-h-0">
              <ProjectManagement user={{ ...user, ...userData }} projects={projects} users={users} />
            </div>
          )}

          {view === "gantt" && (
            <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-0 overflow-hidden max-w-full flex-1 flex flex-col min-h-0">
              <ProjectGanttChart />
            </div>
          )}

          {view === "milestones" && <ProjectMilestonesView />}

          {view === "costing" && <AdminProjectCostingView />}

          {view === "ocr" && <AdminDocumentOCR />}

          {view === "daily-sheet" && <AdminDailySheetsView />}



          <IncomingCallListener />
          {view === "accounts" && <AccountsDashboard />}
          {view === "leads" && <LeadsView />}
          {view === "invoices" && <InvoicesView />}
          {view === "it-assets" && <ITAssetsView />}
          {view === "ai-insights" && <AIInsightsView />}

          {view === "leads" && <LeadsView />}

          {view === "invoices" && <InvoicesView />}

        </div>
    </>
  );
}

/* ================= COMPONENTS ================= */
function NavItem({ icon, label, active = false, onClick, badge, collapsed = false }: any) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 relative ${active ? "bg-[#58576358] text-white shadow-md" : "text-slate-300 hover:bg-white/10 hover:text-white"
        } ${collapsed ? "justify-center" : ""}`}
      title={collapsed ? label : ""}
    >
      <span className={collapsed ? "" : "shrink-0"}>{icon}</span>
      {!collapsed && (
        <>
          <span className="flex-1 text-left">{label}</span>
          {badge !== undefined && (
            <span className="px-2 py-0.5 bg-rose-500 text-white text-xs font-bold rounded-full">{badge}</span>
          )}
        </>
      )}
      {collapsed && badge !== undefined && (
        <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full" />
      )}
    </button>
  );
}