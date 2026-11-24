"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase-browser";
import { motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Button } from "@/components/ui/button";

interface DebugLog {
  id: string;
  created_at: string;
  error_message: string;
  file_path: string;
  line_number: number;
  code_snippet: string;
  ai_solution: string;
  status: string;
}

export default function DebuggerDashboard() {
  const [logs, setLogs] = useState<DebugLog[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchLogs = async () => {
    const { data, error } = await supabase
      .from("debug_logs")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) {
      setLogs(data);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  const markAsResolved = async (id: string) => {
    await supabase.from("debug_logs").update({ status: "resolved" }).eq("id", id);
    fetchLogs(); // Refresh the list
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#1a1a1a] text-white flex items-center justify-center">
        <p className="animate-pulse text-[#c56a4e]">Loading Debug Logs...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#1a1a1a] text-[#f7f5f0] p-6 md:p-12 font-sans">
      <div className="max-w-5xl mx-auto">
        
        <div className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="font-serif text-4xl text-[#c56a4e] mb-2">Auto-Debugger</h1>
            <p className="text-gray-400">AI-powered error catching and fixing.</p>
          </div>
          <Button onClick={fetchLogs} variant="outline" className="border-white/20 text-white hover:bg-white/10 rounded-full">
            Refresh Logs
          </Button>
        </div>

        {logs.length === 0 ? (
          <div className="bg-[#2a2a2a] p-10 rounded-2xl border border-white/10 text-center text-gray-400">
            No errors logged yet. Your code is running perfectly (or the system hasn't been triggered).
          </div>
        ) : (
          <div className="space-y-8">
            {logs.map((log) => (
              <motion.div
                key={log.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`bg-[#2a2a2a] rounded-2xl border ${log.status === 'resolved' ? 'border-green-900/50 opacity-60' : 'border-red-900/50'} overflow-hidden`}
              >
                {/* Header */}
                <div className="bg-[#222] p-4 flex flex-wrap justify-between items-center gap-2 border-b border-white/5">
                  <div className="flex items-center gap-3">
                    <span className={`w-3 h-3 rounded-full ${log.status === 'resolved' ? 'bg-green-500' : 'bg-red-500 animate-pulse'}`}></span>
                    <span className="font-mono text-sm text-gray-300">{log.file_path} : {log.line_number}</span>
                  </div>
                  <span className="text-xs text-gray-500">{new Date(log.created_at).toLocaleString()}</span>
                </div>

                <div className="p-6 space-y-6">
                  {/* The Error */}
                  <div>
                    <h3 className="text-red-400 font-mono text-xs uppercase tracking-wider mb-2">Error Caught</h3>
                    <div className="bg-red-950/30 p-4 rounded-lg border border-red-900/30 text-red-200 font-mono text-sm overflow-x-auto">
                      {log.error_message}
                    </div>
                  </div>

                  {/* The AI Solution */}
                  <div>
                    <h3 className="text-[#c56a4e] font-mono text-xs uppercase tracking-wider mb-2">AI Solution</h3>
                    <div className="bg-[#1a1a1a] p-6 rounded-lg border border-white/10 overflow-x-auto text-sm prose prose-invert prose-pre:bg-[#111] prose-pre:border prose-pre:border-white/10 prose-code:text-[#c56a4e]">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {log.ai_solution}
                      </ReactMarkdown>
                    </div>
                  </div>

                  {/* Actions */}
                  {log.status !== 'resolved' && (
                    <div className="flex justify-end pt-2">
                      <Button 
                        onClick={() => markAsResolved(log.id)}
                        className="bg-green-600 hover:bg-green-500 text-white rounded-full text-xs px-6"
                      >
                        Mark as Resolved
                      </Button>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
