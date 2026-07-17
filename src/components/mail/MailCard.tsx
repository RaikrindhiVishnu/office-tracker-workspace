import React from 'react';
import { Paperclip } from 'lucide-react';
import { Mail } from '@/lib/mail';

interface MailCardProps {
  mail: Mail;
  isSelected: boolean;
  toggleSelect: () => void;
  onClick: () => void;
}

export default function MailCard({ mail, isSelected, toggleSelect, onClick }: MailCardProps) {
  // Format the time
  const displayTime = mail.createdAt 
    ? (mail.createdAt.toDate ? mail.createdAt.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }).toUpperCase() : (mail as any).time)
    : (mail as any).time || "JUST NOW";

  return (
    <div 
      className={`flex items-center px-4 py-3 border-b border-gray-100 hover:bg-gray-50 transition cursor-pointer ${
        isSelected ? "bg-blue-50/50" : ""
      } ${!mail.isRead ? "font-semibold" : ""}`}
      onClick={onClick}
    >
      <div className="flex items-center mr-4">
        <input 
          type="checkbox" 
          className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer ml-1"
          checked={isSelected}
          onChange={toggleSelect}
          onClick={(e) => e.stopPropagation()}
        />
      </div>
      
      <div className="w-[250px] shrink-0 font-medium text-gray-800 text-sm truncate pr-4">
        {mail.senderName || mail.senderEmail || (mail as any).sender}
        {!mail.isRead && (
          <span className="ml-2 w-2 h-2 rounded-full bg-blue-600 inline-block"></span>
        )}
      </div>
      
      <div className="flex-1 flex items-center min-w-0 pr-4">
        {mail.attachments && mail.attachments.length > 0 && (
          <Paperclip className="w-3.5 h-3.5 text-gray-400 mr-2 shrink-0 transform -rotate-45" />
        )}
        <span className={`text-[13px] truncate ${!mail.isRead ? "text-gray-800" : "text-gray-600"}`}>
          {mail.subject} <span className="text-gray-400 font-normal mx-1">-</span> 
          <span className="text-gray-500 font-normal">{mail.body.replace(/(<([^>]+)>)/gi, "").substring(0, 100)}</span>
        </span>
      </div>
      
      <div className="w-[80px] shrink-0 text-right text-[11px] text-gray-500 font-medium">
        {mail.attachments && mail.attachments.length > 0 ? mail.attachments[0].size : ((mail as any).size || "")}
      </div>
      
      <div className="w-[80px] shrink-0 text-right text-[11px] text-gray-500 ml-4 font-medium uppercase">
        {displayTime}
      </div>
    </div>
  );
}
