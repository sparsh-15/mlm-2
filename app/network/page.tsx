"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import LayoutWrapper from "@/components/layout-wrapper"
import PageHeader from "@/components/page-header"
import { mockUserLeadsData } from "@/lib/mock-data"
import CollapsibleNetworkTree from "@/components/collapsible-network-tree"
import { getCurrentUser } from "@/lib/user-utils"

export default function NetworkPage() {
  const router = useRouter()
  const [userLeads, setUserLeads] = useState<any[]>([])

  useEffect(() => {
    const user = getCurrentUser()
    if (!user) {
      router.push("/")
      return
    }

    const leads = mockUserLeadsData[user.email] || []
    setUserLeads(leads)
  }, [router])

  return (
    <LayoutWrapper>
      <div className="min-h-screen pb-24 max-w-[430px] mx-auto bg-background">
        <PageHeader title="My Network" />

        <div className="p-4 pb-8">
          {/* Info Banner */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-foreground font-medium">
              <span className="font-semibold">📊 Your Direct Leads</span>
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Click to expand/collapse to see your direct referrals and their network.
            </p>
          </div>

          {/* Network Tree - Shows only user's leads */}
          {userLeads.length > 0 ? (
            <CollapsibleNetworkTree data={userLeads} />
          ) : (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No leads yet. Start referring to build your network!</p>
            </div>
          )}
        </div>
      </div>
    </LayoutWrapper>
  )
}
