import React from 'react';
import { Paperclip, Send } from 'lucide-react';
import { Mail } from '@/lib/mail';
import MailCard from './MailCard';

interface MailListProps {
  mails: Mail[];
  loading: boolean;
  selectedMails: string[];
  toggleSelect: (id: string) => void;
  onMailClick: (mail: Mail) => void;
  emptyMessage?: string;
}

export default function MailList({ mails, loading, selectedMails, toggleSelect, onMailClick, emptyMessage = "Your inbox is empty." }: MailListProps) {
  
  // Grouping logic based on time (Simplified for UI, normally you'd parse createdAt)
  // For demo, we just group by "Today", "Yesterday", "Older"
  const getGroup = (mail: Mail) => {
    // In a real app, parse mail.createdAt and compare with current date
    // We'll just distribute mock mails randomly or use a fallback
    return "Today"; // Placeholder logic, ideally use mail data
  };

  const groupOrder = ["Today", "Yesterday", "Older"];
  
  // Actually, let's just group by the `group` property we added in MOCK_MAILS, or default to "Today"
  const groups = Array.from(new Set(mails.map(m => (m as any).group || "Today")))
    .sort((a, b) => {
      const idxA = groupOrder.indexOf(a);
      const idxB = groupOrder.indexOf(b);
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return 0;
    });

  if (loading) {
    return <div className="p-8 text-center text-gray-500">Loading mails...</div>;
  }

  if (mails.length === 0) {
    return (
      <div className="p-8 text-center text-gray-500 flex flex-col items-center h-full justify-center">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <Send className="w-6 h-6 text-gray-300" />
        </div>
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto">
      {groups.map(group => (
        <div key={group}>
          <div className="px-5 py-2 bg-[#f3f4f6] text-gray-600 text-xs font-semibold border-b border-gray-200 uppercase tracking-wide sticky top-0 z-10">
            {group}
          </div>
          
          <div>
            {mails.filter(m => ((m as any).group || "Today") === group).map(mail => (
              <MailCard 
                key={mail.id} 
                mail={mail} 
                isSelected={selectedMails.includes(mail.id!)} 
                toggleSelect={() => toggleSelect(mail.id!)}
                onClick={() => onMailClick(mail)}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
