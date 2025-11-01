"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import LayoutWrapper from "@/components/layout-wrapper"
import CollapsibleNetworkTree from "@/components/collapsible-network-tree"
import { mockUserLeadsData } from "@/lib/mock-data"
import { isAdmin } from "@/lib/user-utils"
import { ArrowLeft } from "lucide-react"

export default function AdminUserNetwork() {
  const router = useRouter()
  const params = useParams()
  const email = params.email as string
  const [userLeads, setUserLeads] = useState<any[]>([])

  useEffect(() => {
    if (!isAdmin()) {
      router.push("/dashboard")
      return
    }

    const leads = mockUserLeadsData[email] || []
    setUserLeads(leads)
  }, [email, router])

  return (
    <LayoutWrapper>
      <div className="min-h-screen pb-24 max-w-[430px] mx-auto bg-background">
        <div className="sticky top-0 bg-background border-b border-border p-4 flex items-center gap-3">
          <button onClick={() => router.back()} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="font-bold text-foreground">{email.split("@")[0].toUpperCase()} Network</h1>
            <p className="text-xs text-muted-foreground">{email}</p>
          </div>
        </div>

        <div className="p-4 pb-8">
          {userLeads.length > 0 ? (
            <CollapsibleNetworkTree data={userLeads} />
          ) : (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No network data available</p>
            </div>
          )}
        </div>
      </div>
    </LayoutWrapper>
  )
}
