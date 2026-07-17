import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp, updateDoc, doc, deleteDoc, getDocs, query, where, orderBy, getDoc } from "firebase/firestore";

export interface Mail {
  id?: string; // document id
  messageId?: string;
  senderId: string;
  senderEmail: string;
  senderName: string;
  receiverId: string;
  receiverEmail: string;
  receiverName: string;
  subject: string;
  body: string;
  attachments?: { url: string; name: string; size: string; type: string }[];
  folder: "Inbox" | "Sent" | "Drafts" | "Archive" | "Trash" | "Spam";
  isRead: boolean;
  isStarred: boolean;
  priority: "High" | "Normal" | "Low";
  labels: string[];
  createdAt: any;
  updatedAt: any;
}

export const sendMail = async (mailData: Omit<Mail, "id" | "createdAt" | "updatedAt">) => {
  try {
    const docRef = await addDoc(collection(db, "mails"), {
      ...mailData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    console.error("Error sending mail:", error);
    throw error;
  }
};

export const markMailAsRead = async (mailId: string) => {
  try {
    const mailRef = doc(db, "mails", mailId);
    await updateDoc(mailRef, {
      isRead: true,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    console.error("Error marking mail as read:", error);
  }
};

export const moveMailToFolder = async (mailId: string, folder: Mail["folder"]) => {
  try {
    const mailRef = doc(db, "mails", mailId);
    await updateDoc(mailRef, {
      folder,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    console.error(`Error moving mail to ${folder}:`, error);
  }
};

export const deleteMail = async (mailId: string) => {
  try {
    const mailRef = doc(db, "mails", mailId);
    await deleteDoc(mailRef);
  } catch (error) {
    console.error("Error deleting mail:", error);
  }
};
