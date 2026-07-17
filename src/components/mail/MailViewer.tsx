import React, { useEffect } from 'react';
import { ArrowLeft, MoreVertical, Reply, Forward, Trash2, Archive, Star, Clock } from 'lucide-react';
import { Mail, markMailAsRead, moveMailToFolder, deleteMail } from '@/lib/mail';

interface MailViewerProps {
  mail: Mail;
  onBack: () => void;
  onClose: () => void;
}

export default function MailViewer({ mail, onBack, onClose }: MailViewerProps) {
  
  useEffect(() => {
    if (mail.id && !mail.isRead) {
      markMailAsRead(mail.id);
    }
  }, [mail]);

  const displayTime = mail.createdAt 
    ? (mail.createdAt.toDate ? mail.createdAt.toDate().toLocaleString() : (mail as any).time)
    : (mail as any).time || "JUST NOW";

  const handleTrash = async () => {
    if (!mail.id) return;
    if (mail.folder === "Trash") {
      await deleteMail(mail.id);
    } else {
      await moveMailToFolder(mail.id, "Trash");
    }
    onBack();
  };

  const handleArchive = async () => {
    if (!mail.id) return;
    await moveMailToFolder(mail.id, "Archive");
    onBack();
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-white relative animate-in fade-in duration-200">
      {/* Viewer Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-white">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-1.5 hover:bg-gray-100 rounded-full text-gray-500 transition">
            <ArrowLeft className="w-5 h-5" />
          </button>
          
          <div className="h-6 w-px bg-gray-200"></div>
          
          <button onClick={handleArchive} className="p-1.5 hover:bg-gray-100 rounded text-gray-600 transition" title="Archive">
            <Archive className="w-4 h-4" />
          </button>
          <button onClick={handleTrash} className="p-1.5 hover:bg-gray-100 rounded text-gray-600 transition" title="Trash">
            <Trash2 className="w-4 h-4" />
          </button>
          <button className="p-1.5 hover:bg-gray-100 rounded text-gray-600 transition" title="Snooze">
            <Clock className="w-4 h-4" />
          </button>
        </div>
        
        <div className="flex items-center gap-2">
          <button className="text-gray-500 hover:text-gray-800 p-1.5 rounded-full hover:bg-gray-100 transition">
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Mail Content */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-4xl mx-auto">
          {/* Subject */}
          <div className="flex items-start justify-between mb-8">
            <h1 className="text-2xl font-normal text-gray-900">{mail.subject}</h1>
            <button className="text-gray-400 hover:text-yellow-500 transition">
              <Star className={`w-5 h-5 ${mail.isStarred ? 'fill-yellow-500 text-yellow-500' : ''}`} />
            </button>
          </div>
          
          {/* Sender Info */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-lg">
                {(mail.senderName || mail.senderEmail || (mail as any).sender || "U")[0].toUpperCase()}
              </div>
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="font-semibold text-gray-900">{mail.senderName || mail.senderEmail || (mail as any).sender}</span>
                  <span className="text-xs text-gray-500">&lt;{mail.senderEmail || "email@example.com"}&gt;</span>
                </div>
                <div className="text-xs text-gray-500 mt-0.5">
                  to me
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-500">{displayTime}</span>
              <div className="flex items-center gap-1 text-gray-500">
                <button className="p-1.5 hover:bg-gray-100 rounded transition" title="Reply">
                  <Reply className="w-4 h-4" />
                </button>
                <button className="p-1.5 hover:bg-gray-100 rounded transition" title="Forward">
                  <Forward className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
          
          {/* Body */}
          <div className="prose max-w-none text-gray-800 text-sm leading-relaxed whitespace-pre-wrap">
            {mail.body}
          </div>
          
          {/* Attachments */}
          {mail.attachments && mail.attachments.length > 0 && (
            <div className="mt-8 pt-6 border-t border-gray-100">
              <h3 className="text-xs font-semibold text-gray-500 uppercase mb-4">{mail.attachments.length} Attachments</h3>
              <div className="flex flex-wrap gap-4">
                {mail.attachments.map((att, idx) => (
                  <div key={idx} className="border border-gray-200 rounded-lg p-3 flex items-center gap-3 w-64 hover:bg-gray-50 cursor-pointer transition">
                    <div className="w-10 h-10 bg-red-100 text-red-600 rounded flex items-center justify-center font-bold text-xs uppercase">
                      {att.type.split('/')[1] || 'FILE'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-gray-800 truncate">{att.name}</div>
                      <div className="text-xs text-gray-500">{att.size}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* Reply Area */}
          <div className="mt-8 pt-6">
            <button className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded text-sm font-medium text-gray-700 hover:bg-gray-50 transition">
              <Reply className="w-4 h-4" />
              Reply
            </button>
            <button className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded text-sm font-medium text-gray-700 hover:bg-gray-50 transition ml-2">
              <Forward className="w-4 h-4" />
              Forward
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
