"use client";

import MeetChatApp from "@/components/MeetChatAppUpdated";
import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, getDocs, query, where } from "firebase/firestore";
import { useAuth } from "@/context/AuthContext";

/* ================= TYPES ================= */

type User = {
  uid: string;
  email: string;
  name?: string;
  profilePhoto?: string;
};

/* ================= PAGE ================= */

export default function MeetPage() {
  const { userData } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (userData?.companyId) {
      loadUsers();
    }
  }, [userData?.companyId]);

  const loadUsers = async () => {
    try {
      if (!userData?.companyId) return;
      const snap = await getDocs(query(collection(db, "users"), where("companyId", "==", userData.companyId)));

      const list: User[] = snap.docs.map((doc) => {
        const data = doc.data() as Partial<User>;

        return {
          uid: doc.id,
          email: data.email ?? "", // prevents TS crash
          name: data.name ?? "Unknown User",
          profilePhoto: data.profilePhoto ?? "",
        };
      });

      setUsers(list);
    } catch (error) {
      console.error("Failed to load users:", error);
    } finally {
      setLoading(false);
    }
  };

  /* ================= UI ================= */

  if (loading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-slate-900 text-white">
        Loading meeting users...
      </div>
    );
  }

  return (
    <div className="h-screen w-screen bg-slate-900">
      <MeetChatApp
        users={users}
        isOpen={true}
        onClose={() => window.close()}
      />
    </div>
  );
}
