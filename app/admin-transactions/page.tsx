"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import LayoutWrapper from "@/components/layout-wrapper"
import PageHeader from "@/components/page-header"
import { mockAdminTransactions } from "@/lib/mock-data"
import { isAdmin } from "@/lib/user-utils"
import { CheckCircle, Clock, XCircle } from "lucide-react"

export default function AdminTransactions() {
  const router = useRouter()

  useEffect(() => {
    if (!isAdmin()) {
      router.push("/dashboard")
    }
  }, [router])

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-4 h-4 text-emerald-600" />
      case "pending":
        return <Clock className="w-4 h-4 text-amber-600" />
      case "failed":
        return <XCircle className="w-4 h-4 text-red-600" />
      default:
        return null
    }
  }

  const getStatusBg = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-emerald-50"
      case "pending":
        return "bg-amber-50"
      case "failed":
        return "bg-red-50"
      default:
        return "bg-gray-50"
    }
  }

  return (
    <LayoutWrapper>
      <div className="min-h-screen pb-24 max-w-[430px] mx-auto bg-background">
        <PageHeader title="All Transactions" />

        <div className="p-4 pb-8">
          {/* Filters */}
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
            <button className="px-4 py-2 bg-primary text-white rounded-full text-xs font-semibold whitespace-nowrap">
              All
            </button>
            <button className="px-4 py-2 bg-gray-100 text-foreground rounded-full text-xs font-semibold whitespace-nowrap hover:bg-gray-200">
              Completed
            </button>
            <button className="px-4 py-2 bg-gray-100 text-foreground rounded-full text-xs font-semibold whitespace-nowrap hover:bg-gray-200">
              Pending
            </button>
            <button className="px-4 py-2 bg-gray-100 text-foreground rounded-full text-xs font-semibold whitespace-nowrap hover:bg-gray-200">
              Failed
            </button>
          </div>

          {/* Transactions List */}
          <div className="space-y-3">
            {mockAdminTransactions.map((transaction) => (
              <div
                key={transaction.id}
                className={`border border-border rounded-lg p-4 ${getStatusBg(transaction.status)}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground text-sm">{transaction.user}</h4>
                    <p className="text-xs text-muted-foreground">
                      {transaction.type === "commission" && "Commission"}
                      {transaction.type === "bonus" && "Bonus"}
                      {transaction.type === "withdrawal" && "Withdrawal"}
                      {transaction.type === "referral" && "Referral Bonus"}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-foreground">₹{transaction.amount.toLocaleString("en-IN")}</div>
                    <div className="flex items-center justify-end gap-1 mt-1">
                      {getStatusIcon(transaction.status)}
                      <span className="text-xs font-medium">
                        {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>📅 {new Date(transaction.date).toLocaleDateString("en-IN")}</span>
                  <button className="px-3 py-1 bg-white rounded hover:bg-gray-50 transition-colors">View</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </LayoutWrapper>
  )
}
