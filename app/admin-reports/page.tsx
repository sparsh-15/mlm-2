"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import LayoutWrapper from "@/components/layout-wrapper"
import PageHeader from "@/components/page-header"
import { mockChartData, mockMembersData } from "@/lib/mock-data"
import { isAdmin } from "@/lib/user-utils"
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

export default function AdminReports() {
  const router = useRouter()

  useEffect(() => {
    if (!isAdmin()) {
      router.push("/dashboard")
    }
  }, [router])

  return (
    <LayoutWrapper>
      <div className="min-h-screen pb-24 max-w-[430px] mx-auto bg-background">
        <PageHeader title="Reports & Analytics" />

        <div className="p-4 pb-8">
          {/* Weekly Earnings Chart */}
          <div className="bg-card border border-border rounded-lg p-4 mb-6">
            <h3 className="font-semibold text-foreground mb-4">Weekly Earnings Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={mockChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Line type="monotone" dataKey="earnings" stroke="var(--primary)" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Members by Level Chart */}
          <div className="bg-card border border-border rounded-lg p-4 mb-6">
            <h3 className="font-semibold text-foreground mb-4">Members Distribution by Level</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={mockMembersData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="level" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="members" fill="var(--primary)" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Summary Stats */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-semibold text-foreground mb-3">System Overview</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Daily Earnings:</span>
                <span className="font-bold text-foreground">
                  ₹{mockChartData.reduce((sum, d) => sum + d.earnings, 0).toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Members Joined (Weekly):</span>
                <span className="font-bold text-foreground">
                  {mockChartData.reduce((sum, d) => sum + d.members, 0)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Average Daily Commission:</span>
                <span className="font-bold text-foreground">
                  ₹{(mockChartData.reduce((sum, d) => sum + d.commission, 0) / 7).toLocaleString("en-IN")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </LayoutWrapper>
  )
}
