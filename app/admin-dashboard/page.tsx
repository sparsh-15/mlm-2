"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import LayoutWrapper from "@/components/layout-wrapper"
import PageHeader from "@/components/page-header"
import { mockAdminData } from "@/lib/mock-data"
import { isAdmin } from "@/lib/user-utils"
import { ArrowUp, Users, CreditCard, TrendingUp } from "lucide-react"

export default function AdminDashboard() {
  const router = useRouter()

  useEffect(() => {
    if (!isAdmin()) {
      router.push("/dashboard")
    }
  }, [router])

  return (
    <LayoutWrapper>
      <div className="min-h-screen pb-24 max-w-[430px] mx-auto bg-background">
        <PageHeader title="Admin Dashboard" />

        <div className="p-4 pb-8">
          {/* Admin Header Alert */}
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-foreground font-semibold">Admin Panel</p>
            <p className="text-xs text-muted-foreground mt-1">You have full access to all users and transactions</p>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            {/* Total Members */}
            <div className="bg-card border border-border rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-muted-foreground">Total Members</span>
                <Users className="w-4 h-4 text-primary" />
              </div>
              <div className="text-2xl font-bold text-foreground">
                {mockAdminData.totalMembers.toLocaleString("en-IN")}
              </div>
              <p className="text-xs text-muted-foreground mt-1">Across all networks</p>
            </div>

            {/* Active Members */}
            <div className="bg-card border border-border rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-muted-foreground">Active Members</span>
                <TrendingUp className="w-4 h-4 text-secondary" />
              </div>
              <div className="text-2xl font-bold text-foreground">
                {mockAdminData.activeMembers.toLocaleString("en-IN")}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {Math.round((mockAdminData.activeMembers / mockAdminData.totalMembers) * 100)}% activity rate
              </p>
            </div>

            {/* Pending Payouts */}
            <div className="bg-card border border-border rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-muted-foreground">Pending Payouts</span>
                <CreditCard className="w-4 h-4 text-orange-600" />
              </div>
              <div className="text-2xl font-bold text-foreground">
                ₹{mockAdminData.pendingPayouts.toLocaleString("en-IN")}
              </div>
              <p className="text-xs text-muted-foreground mt-1">Ready to process</p>
            </div>

            {/* System Revenue */}
            <div className="bg-card border border-border rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-muted-foreground">System Revenue</span>
                <ArrowUp className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="text-2xl font-bold text-foreground">
                ₹{mockAdminData.systemRevenue.toLocaleString("en-IN")}
              </div>
              <p className="text-xs text-muted-foreground mt-1">Monthly growth: +{mockAdminData.monthlyGrowth}%</p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-foreground mb-3">Quick Actions</h3>
            <button className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
              Process Pending Payouts
            </button>
            <button className="w-full bg-secondary text-white py-3 rounded-lg font-semibold hover:bg-teal-700 transition-colors">
              View All Transactions
            </button>
            <button className="w-full bg-border text-foreground py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors">
              Generate Reports
            </button>
          </div>
        </div>
      </div>
    </LayoutWrapper>
  )
}
