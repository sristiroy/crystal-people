import { useEffect, useState } from "react";
import { supabase } from "./lib/supabase";
import {
  Users,
  Star,
  TrendingUp,
  Award,
  ChevronRight,
  X,
  MessageSquare,
  ClipboardCheck,
  RefreshCw,
  BarChart3
} from "lucide-react";

function App() {
  const [employees, setEmployees] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [role, setRole] = useState("manager");
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      setLoadError("");

      try {
        const [employeeResult, reviewResult] = await Promise.all([
          supabase.from("employees").select("*").order("name"),
          supabase
            .from("reviews")
            .select("*")
            .order("review_month", { ascending: false })
        ]);

        if (employeeResult.error) throw employeeResult.error;
        if (reviewResult.error) throw reviewResult.error;

        setEmployees(employeeResult.data || []);
        setReviews(reviewResult.data || []);
      } catch (error) {
        setLoadError(error.message || "Unable to load data.");
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [refresh]);

  const reviewedEmployees = new Set(
    reviews.map((review) => review.employee_id)
  ).size;

  const averageTeamScore =
    reviews.length > 0
      ? (
          reviews.reduce(
            (sum, review) =>
              sum +
              Number(review.output_quality) +
              Number(review.attendance) +
              Number(review.teamwork),
            0
          ) /
          (reviews.length * 3)
        ).toFixed(1)
      : "—";

  const reviewCompletion =
    employees.length > 0
      ? Math.round((reviewedEmployees / employees.length) * 100)
      : 0;

  const employeeRankings = employees
    .map((employee) => {
      const employeeReviews = reviews.filter(
        (review) => review.employee_id === employee.id
      );

      const average =
        employeeReviews.length > 0
          ? employeeReviews.reduce(
              (sum, review) =>
                sum +
                (
                  Number(review.output_quality) +
                  Number(review.attendance) +
                  Number(review.teamwork)
                ) / 3,
              0
            ) / employeeReviews.length
          : 0;

      return {
        ...employee,
        average: Number(average.toFixed(2)),
        reviewCount: employeeReviews.length
      };
    })
    .filter((employee) => employee.reviewCount > 0)
    .sort((a, b) => b.average - a.average);

  const categoryAverages = [
    {
      label: "Output Quality",
      value:
        reviews.length > 0
          ? reviews.reduce(
              (sum, review) => sum + Number(review.output_quality),
              0
            ) / reviews.length
          : 0
    },
    {
      label: "Attendance",
      value:
        reviews.length > 0
          ? reviews.reduce(
              (sum, review) => sum + Number(review.attendance),
              0
            ) / reviews.length
          : 0
    },
    {
      label: "Teamwork",
      value:
        reviews.length > 0
          ? reviews.reduce(
              (sum, review) => sum + Number(review.teamwork),
              0
            ) / reviews.length
          : 0
    }
  ];

  if (loading) {
    return (
      <div className="min-h-screen grid place-items-center text-slate-600">
        Loading Crystal People...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f7fb] text-slate-800">
      <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 text-white p-2 rounded-xl">
            <Users size={22} />
          </div>

          <div>
            <h1 className="font-extrabold text-xl tracking-tight">
              Crystal People
            </h1>
            <p className="text-xs text-slate-500">
              Performance Management
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-sm text-slate-500 hidden sm:block">
            Demo workspace
          </span>

          <button
            onClick={() => {
              setRole(role === "manager" ? "employee" : "manager");
              setSelectedEmployee(null);
            }}
            className="bg-indigo-50 text-indigo-700 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-100"
          >
            Switch to {role === "manager" ? "Employee" : "Manager"}
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 md:p-9">
        <div className="mb-8">
          <p className="text-sm text-indigo-600 font-semibold mb-2">
            {role === "manager"
              ? "MANAGER WORKSPACE"
              : "EMPLOYEE WORKSPACE"}
          </p>

          <h2 className="text-3xl font-extrabold tracking-tight">
            {role === "manager" ? "Team overview" : "My performance"}
          </h2>

          <p className="text-slate-500 mt-2">
            {role === "manager"
              ? "Manage employee performance and monthly feedback."
              : "View employee performance history and feedback."}
          </p>
        </div>

        {loadError && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-6">
            Database error: {loadError}
            <button
              onClick={() => setRefresh((previous) => previous + 1)}
              className="ml-3 underline font-semibold"
            >
              Retry
            </button>
          </div>
        )}

        {role === "manager" ? (
          <>
            {/* TEAM STATISTICS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
              <StatCard
                icon={<Users />}
                label="Total employees"
                value={employees.length}
              />

              <StatCard
                icon={<Star />}
                label="Reviews submitted"
                value={reviews.length}
              />

              <StatCard
                icon={<TrendingUp />}
                label="Average team score"
                value={
                  averageTeamScore === "—"
                    ? "—"
                    : `${averageTeamScore} / 5`
                }
              />

              <StatCard
                icon={<ClipboardCheck />}
                label="Employees reviewed"
                value={`${reviewedEmployees} / ${employees.length}`}
              />
            </div>

            {/* EMPLOYEE DIRECTORY */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm mb-8">
              <div className="p-6 border-b border-slate-100 flex flex-wrap justify-between items-center gap-3">
                <div>
                  <h3 className="font-bold text-lg">
                    Employee directory
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    Select an employee to start a monthly review.
                  </p>
                </div>

                <span className="text-xs font-semibold bg-indigo-50 text-indigo-700 px-3 py-2 rounded-full">
                  {employees.length} members
                </span>
              </div>

              <div className="divide-y divide-slate-100">
                {employees.map((employee) => {
                  const employeeReviews = reviews.filter(
                    (review) => review.employee_id === employee.id
                  );

                  return (
                    <button
                      key={employee.id}
                      onClick={() => setSelectedEmployee(employee)}
                      className="w-full text-left p-5 flex items-center justify-between hover:bg-slate-50 transition"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-11 h-11 rounded-full bg-indigo-100 text-indigo-700 grid place-items-center font-bold">
                          {employee.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")
                            .slice(0, 2)}
                        </div>

                        <div>
                          <p className="font-semibold">
                            {employee.name}
                          </p>

                          <p className="text-sm text-slate-500">
                            {employee.department} · {employee.id}
                          </p>

                          <p className="text-xs mt-1">
                            {employeeReviews.length > 0 ? (
                              <span className="text-green-600">
                                {employeeReviews.length} review(s) submitted
                              </span>
                            ) : (
                              <span className="text-amber-600">
                                Review pending
                              </span>
                            )}
                          </p>
                        </div>
                      </div>

                      <ChevronRight
                        className="text-slate-400"
                        size={20}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* PERFORMANCE RANKING */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm mb-8">
              <div className="p-6 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="bg-amber-50 text-amber-600 p-3 rounded-xl">
                    <Award size={22} />
                  </div>

                  <div>
                    <h3 className="font-bold text-lg">
                      Performance Ranking
                    </h3>
                    <p className="text-sm text-slate-500 mt-1">
                      Employees ranked by average performance score.
                    </p>
                  </div>
                </div>
              </div>

              {employeeRankings.length === 0 ? (
                <p className="p-6 text-sm text-slate-500">
                  No performance reviews available yet.
                </p>
              ) : (
                <div className="divide-y divide-slate-100">
                  {employeeRankings.map((employee, index) => (
                    <div
                      key={employee.id}
                      className="p-5 flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-10 h-10 rounded-full grid place-items-center font-bold ${
                            index === 0
                              ? "bg-amber-100 text-amber-700"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {index + 1}
                        </div>

                        <div>
                          <p className="font-semibold">
                            {employee.name}
                          </p>
                          <p className="text-sm text-slate-500">
                            {employee.department} · {employee.id}
                          </p>
                          <p className="text-xs text-slate-400 mt-1">
                            {employee.reviewCount} review(s)
                          </p>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <p className="text-lg font-extrabold text-indigo-700">
                          {employee.average.toFixed(2)} / 5
                        </p>
                        <p className="text-xs text-slate-400">
                          Average score
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* TEAM PERFORMANCE CHART */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-indigo-50 text-indigo-600 p-3 rounded-xl">
                  <BarChart3 size={22} />
                </div>
                <div>
                  <h3 className="font-bold text-lg">
                    Team Performance Overview
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    Average scores across the three review categories.
                  </p>
                </div>
              </div>

              {reviews.length === 0 ? (
                <p className="text-sm text-slate-500">
                  No review data available to display.
                </p>
              ) : (
                <div className="space-y-6">
                  {categoryAverages.map((category) => (
                    <div key={category.label}>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="font-semibold">
                          {category.label}
                        </span>
                        <span className="font-bold text-indigo-700">
                          {category.value.toFixed(2)} / 5
                        </span>
                      </div>

                      <div className="w-full bg-slate-100 rounded-full h-4 overflow-hidden">
                        <div
                          className="bg-indigo-600 h-4 rounded-full transition-all"
                          style={{
                            width: `${(category.value / 5) * 100}%`
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* REVIEW COMPLETION */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm mb-8">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h3 className="font-bold text-lg">
                    Review completion
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    Employees with at least one saved review.
                  </p>
                </div>
                <RefreshCw size={20} className="text-indigo-600" />
              </div>

              <div className="flex justify-between text-sm mb-2">
                <span>Completion</span>
                <span className="font-bold">
                  {reviewCompletion}%
                </span>
              </div>

              <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-indigo-600 h-3 rounded-full transition-all"
                  style={{ width: `${reviewCompletion}%` }}
                />
              </div>
            </div>

            {selectedEmployee && (
              <ReviewForm
                employee={selectedEmployee}
                onClose={() => setSelectedEmployee(null)}
                onSaved={() => {
                  setSelectedEmployee(null);
                  setRefresh((previous) => previous + 1);
                }}
              />
            )}
          </>
        ) : (
          <EmployeeView
            employees={employees}
            refresh={refresh}
          />
        )}
      </main>
    </div>
  );
}

function StatCard({ icon, label, value }) {
  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
      <div className="text-indigo-600 mb-4">{icon}</div>
      <p className="text-sm text-slate-500">{label}</p>
      <p className="text-2xl font-extrabold mt-1">{value}</p>
    </div>
  );
}

function ReviewForm({ employee, onClose, onSaved }) {
  const [scores, setScores] = useState({
    output_quality: 3,
    attendance: 3,
    teamwork: 3
  });

  const [comment, setComment] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);

  const [aiLoading, setAiLoading] = useState(false);
  const [aiInsights, setAiInsights] = useState("");
  const [aiError, setAiError] = useState("");

  // Generate AI performance insights using the Vercel API
  async function generateAIInsights() {
    setAiLoading(true);
    setAiError("");
    setAiInsights("");

    try {
      const response = await fetch("/api/insights", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          employeeName: employee.name,
          outputQuality: scores.output_quality,
          attendance: scores.attendance,
          teamwork: scores.teamwork,
          comment
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to generate insights.");
      }

      setAiInsights(data.insights);
    } catch (err) {
      setAiError(err.message || "AI generation failed.");
    } finally {
      setAiLoading(false);
    }
  }

  // Save the monthly review to Supabase
  async function submitReview(e) {
    e.preventDefault();

    setSaving(true);
    setMessage("");
    setError(false);

    const reviewMonth = new Date();

    const month = `${reviewMonth.getFullYear()}-${String(
      reviewMonth.getMonth() + 1
    ).padStart(2, "0")}-01`;

    try {
      const { error: saveError } = await supabase
        .from("reviews")
        .upsert(
          {
            employee_id: employee.id,
            review_month: month,
            ...scores,
            comment
          },
          {
            onConflict: "employee_id,review_month"
          }
        );

      if (saveError) throw saveError;

      setMessage("Review saved successfully!");

      setTimeout(() => {
        onSaved();
      }, 700);
    } catch (saveError) {
      setError(true);
      setMessage(saveError.message || "Unable to save review.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 bg-slate-900/40 z-50 flex items-center justify-center p-4">
      <form
        onSubmit={submitReview}
        className="bg-white rounded-2xl p-7 w-full max-w-lg shadow-xl max-h-[90vh] overflow-y-auto"
      >
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-xl font-bold">
              Monthly performance review
            </h3>
            <p className="text-sm text-slate-500">
              {employee.name} · {employee.department}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700"
            aria-label="Close review"
          >
            <X size={22} />
          </button>
        </div>

        {[
          ["output_quality", "Output Quality"],
          ["attendance", "Attendance"],
          ["teamwork", "Teamwork"]
        ].map(([key, label]) => (
          <div className="mb-6" key={key}>
            <div className="flex justify-between mb-2">
              <label className="font-semibold text-sm">
                {label}
              </label>

              <span className="text-indigo-700 font-bold">
                {scores[key]} / 5
              </span>
            </div>

            <input
              type="range"
              min="1"
              max="5"
              step="1"
              value={scores[key]}
              onChange={(e) =>
                setScores({
                  ...scores,
                  [key]: Number(e.target.value)
                })
              }
              className="w-full accent-indigo-600"
            />

            <div className="flex justify-between text-xs text-slate-400">
              <span>1 - Needs improvement</span>
              <span>5 - Excellent</span>
            </div>
          </div>
        ))}

        <label className="block text-sm font-semibold mb-2">
          Manager comments
        </label>

        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows="4"
          placeholder="Write constructive feedback..."
          className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-indigo-500 mb-4"
        />

        {/* AI INSIGHTS BUTTON */}
        <button
          type="button"
          onClick={generateAIInsights}
          disabled={aiLoading}
          className="w-full mb-4 bg-violet-600 text-white rounded-xl py-3 font-semibold hover:bg-violet-700 disabled:opacity-50"
        >
          {aiLoading
            ? "Generating AI insights..."
            : "Generate AI Insights"}
        </button>

        {aiError && (
          <p className="text-sm text-red-600 mb-4">
            {aiError}
          </p>
        )}

        {aiInsights && (
          <div className="bg-violet-50 border border-violet-200 rounded-xl p-4 mb-5">
            <h4 className="font-bold text-violet-900 mb-2">
              AI Performance Insights
            </h4>

            <p className="text-sm text-slate-700 whitespace-pre-wrap">
              {aiInsights}
            </p>

            <p className="text-xs text-slate-500 mt-3">
              AI-generated suggestions are advisory and should be reviewed
              by the manager.
            </p>
          </div>
        )}

        {message && (
          <p
            className={`text-sm mb-4 ${
              error ? "text-red-600" : "text-green-600"
            }`}
          >
            {message}
          </p>
        )}

        <button
          type="submit"
          disabled={saving}
          className="w-full bg-indigo-600 text-white rounded-xl py-3 font-semibold hover:bg-indigo-700 disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save monthly review"}
        </button>
      </form>
    </div>
  );
}

function EmployeeView({ employees, refresh }) {
  const [employeeId, setEmployeeId] = useState(
    employees[0]?.id || ""
  );

  const [reviews, setReviews] = useState([]);
  const [loadingReviews, setLoadingReviews] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadReviews() {
      if (!employeeId) {
        setReviews([]);
        return;
      }

      setLoadingReviews(true);
      setError("");

      try {
        const { data, error: reviewError } = await supabase
          .from("reviews")
          .select("*")
          .eq("employee_id", employeeId)
          .order("review_month", { ascending: false });

        if (reviewError) throw reviewError;

        setReviews(data || []);
      } catch (reviewError) {
        setError(reviewError.message || "Unable to load reviews.");
        setReviews([]);
      } finally {
        setLoadingReviews(false);
      }
    }

    loadReviews();
  }, [employeeId, refresh]);

  const selectedEmployee = employees.find(
    (employee) => employee.id === employeeId
  );

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <h3 className="font-bold text-lg mb-2">
        Employee performance history
      </h3>

      <p className="text-sm text-slate-500 mb-5">
        Demo mode: choose an employee to view their reviews.
      </p>

      <select
        value={employeeId}
        onChange={(e) => setEmployeeId(e.target.value)}
        className="border border-slate-200 rounded-lg p-3 w-full mb-6"
      >
        {employees.map((employee) => (
          <option key={employee.id} value={employee.id}>
            {employee.name}
          </option>
        ))}
      </select>

      {selectedEmployee && (
        <div className="mb-5">
          <p className="font-semibold">
            {selectedEmployee.name}
          </p>
          <p className="text-sm text-slate-500">
            {selectedEmployee.department} · {selectedEmployee.id}
          </p>
        </div>
      )}

      {loadingReviews ? (
        <p className="text-slate-500 text-sm py-8 text-center">
          Loading performance history...
        </p>
      ) : error ? (
        <p className="text-red-600 text-sm py-8 text-center">
          {error}
        </p>
      ) : reviews.length === 0 ? (
        <p className="text-slate-500 text-sm py-8 text-center">
          No performance reviews yet. Ask your manager to submit one.
        </p>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => {
            const average = (
              (
                Number(review.output_quality) +
                Number(review.attendance) +
                Number(review.teamwork)
              ) / 3
            ).toFixed(1);

            return (
              <div
                key={review.id}
                className="border border-slate-100 rounded-xl p-5"
              >
                <div className="flex justify-between items-center mb-4 gap-3">
                  <p className="font-bold">
                    {new Date(
                      `${review.review_month}T00:00:00`
                    ).toLocaleDateString("en-IN", {
                      month: "long",
                      year: "numeric"
                    })}
                  </p>

                  <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full font-bold whitespace-nowrap">
                    {average} / 5
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3 text-sm mb-4">
                  <Score
                    label="Quality"
                    value={review.output_quality}
                  />

                  <Score
                    label="Attendance"
                    value={review.attendance}
                  />

                  <Score
                    label="Teamwork"
                    value={review.teamwork}
                  />
                </div>

                <div className="bg-slate-50 rounded-lg p-4 text-sm">
                  <p className="font-semibold mb-1 flex items-center gap-2">
                    <MessageSquare size={15} />
                    Manager feedback
                  </p>

                  {review.comment || "No comment provided."}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function Score({ label, value }) {
  return (
    <div className="bg-slate-50 rounded-lg p-3">
      <p className="text-slate-500">{label}</p>
      <p className="font-bold text-lg">{value}/5</p>
    </div>
  );
}

export default App;