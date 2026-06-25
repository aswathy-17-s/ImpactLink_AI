import { useState, useEffect } from "react";
import { Flag, Shield, AlertTriangle, CheckCircle, Clock, MoreVertical } from "lucide-react";
import { motion } from "motion/react";

interface ModerationReport {
  _id: string;
  reported_user_id: string;
  reporter_id: string;
  content: string;
  reason: string;
  status: "pending" | "reviewed" | "action_taken" | "dismissed";
  created_at: string;
  admin_notes?: string;
}

export function ModerationDashboard() {
  const [reports, setReports] = useState<ModerationReport[]>([]);
  const [filter, setFilter] = useState<"pending" | "all">("pending");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReports();
  }, [filter]);

  const fetchReports = async () => {
    try {
      const response = await fetch("/api/moderation/logs?limit=50");
      const data = await response.json();
      let filtered = data.logs;
      if (filter === "pending") {
        filtered = filtered.filter((r: ModerationReport) => r.status === "pending");
      }
      setReports(filtered);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching reports:", error);
      setLoading(false);
    }
  };

  const handleReportAction = async (
    reportId: string,
    action: "reviewed" | "action_taken" | "dismissed",
    notes: string
  ) => {
    try {
      await fetch(`/api/moderation/logs/${reportId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: action, admin_notes: notes }),
      });
      fetchReports();
    } catch (error) {
      console.error("Error updating report:", error);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock className="w-5 h-5 text-yellow-600" />;
      case "reviewed":
        return <Shield className="w-5 h-5 text-blue-600" />;
      case "action_taken":
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case "dismissed":
        return <AlertTriangle className="w-5 h-5 text-gray-600" />;
      default:
        return <Flag className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-50 border-yellow-200";
      case "reviewed":
        return "bg-blue-50 border-blue-200";
      case "action_taken":
        return "bg-green-50 border-green-200";
      case "dismissed":
        return "bg-gray-50 border-gray-200";
      default:
        return "bg-white border-gray-200";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
            <Shield className="w-8 h-8 text-red-600" />
            <span className="bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">
              Moderation Dashboard
            </span>
          </h1>
          <p className="text-gray-600">Review and manage user reports</p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8 flex gap-3"
        >
          <button
            onClick={() => setFilter("pending")}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              filter === "pending"
                ? "bg-red-600 text-white shadow-lg"
                : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
            }`}
          >
            Pending ({reports.filter(r => r.status === "pending").length})
          </button>
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              filter === "all"
                ? "bg-red-600 text-white shadow-lg"
                : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
            }`}
          >
            All Reports ({reports.length})
          </button>
        </motion.div>

        {/* Reports List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-4"
        >
          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-500">Loading reports...</p>
            </div>
          ) : reports.length === 0 ? (
            <div className="bg-green-50 border-2 border-green-200 rounded-lg p-12 text-center">
              <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <p className="text-green-700 font-semibold text-lg">No reports found!</p>
              <p className="text-green-600">All users are behaving appropriately.</p>
            </div>
          ) : (
            reports.map((report, idx) => (
              <motion.div
                key={report._id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className={`border-2 rounded-lg p-6 ${getStatusColor(report.status)}`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="mt-1">
                      {getStatusIcon(report.status)}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-900 mb-2">
                        Report: {report.reported_user_id}
                      </h3>
                      <div className="space-y-2 mb-3">
                        <p className="text-sm text-gray-600">
                          <strong>Reporter:</strong> {report.reporter_id}
                        </p>
                        <p className="text-sm text-gray-600">
                          <strong>Reason:</strong>{" "}
                          <span className="inline-block bg-red-100 text-red-800 px-2 py-1 rounded mt-1">
                            {report.reason}
                          </span>
                        </p>
                        <p className="text-sm text-gray-600">
                          <strong>Date:</strong> {new Date(report.created_at).toLocaleString()}
                        </p>
                      </div>

                      <div className="bg-white/50 rounded p-3 mb-4">
                        <p className="text-sm font-semibold text-gray-900 mb-1">Reported Content:</p>
                        <p className="text-sm text-gray-700 italic">"{report.content}"</p>
                      </div>

                      {report.admin_notes && (
                        <div className="bg-white/70 rounded p-3">
                          <p className="text-sm font-semibold text-gray-900 mb-1">Admin Notes:</p>
                          <p className="text-sm text-gray-700">{report.admin_notes}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Status Badge */}
                  <div className="ml-4">
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r">
                      {report.status === "pending" && "from-yellow-500 to-orange-500"}
                      {report.status === "reviewed" && "from-blue-500 to-indigo-500"}
                      {report.status === "action_taken" && "from-green-500 to-emerald-500"}
                      {report.status === "dismissed" && "from-gray-500 to-slate-500"}
                      {report.status.toUpperCase()}
                    </span>
                  </div>
                </div>

                {/* Actions (for pending reports) */}
                {report.status === "pending" && (
                  <div className="mt-4 pt-4 border-t border-gray-300/50 flex gap-2">
                    <button
                      onClick={() =>
                        handleReportAction(
                          report._id,
                          "action_taken",
                          "User blocked for violations"
                        )
                      }
                      className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-semibold transition-colors flex items-center gap-2"
                    >
                      <Shield className="w-4 h-4" />
                      Block User
                    </button>
                    <button
                      onClick={() =>
                        handleReportAction(
                          report._id,
                          "reviewed",
                          "Reviewed - no action taken"
                        )
                      }
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold transition-colors"
                    >
                      Review
                    </button>
                    <button
                      onClick={() =>
                        handleReportAction(
                          report._id,
                          "dismissed",
                          "False report"
                        )
                      }
                      className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 font-semibold transition-colors"
                    >
                      Dismiss
                    </button>
                  </div>
                )}
              </motion.div>
            ))
          )}
        </motion.div>
      </div>
    </div>
  );
}
