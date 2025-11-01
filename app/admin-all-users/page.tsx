"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import LayoutWrapper from "@/components/layout-wrapper"
import PageHeader from "@/components/page-header"
import { mockUserLeadsData } from "@/lib/mock-data"
import { isAdmin } from "@/lib/user-utils"
import { Search, ChevronRight } from "lucide-react"

interface UserData {
  email: string
  leadCount: number
  totalEarnings: number
  activeMembers: number
}

export default function AdminAllUsers() {
  const router = useRouter()
  const [users, setUsers] = useState<UserData[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [filteredUsers, setFilteredUsers] = useState<UserData[]>([])

  useEffect(() => {
    if (!isAdmin()) {
      router.push("/dashboard")
      return
    }

    const userData: UserData[] = Object.entries(mockUserLeadsData).map(([email, leads]) => {
      const totalEarnings = leads.reduce((sum, lead) => sum + lead.earnings, 0)
      const activeMembers = leads.filter((lead) => lead.status === "active").length

      return {
        email,
        leadCount: leads.length - 1, // Exclude the user themselves
        totalEarnings,
        activeMembers,
      }
    })

    setUsers(userData)
    setFilteredUsers(userData)
  }, [router])

  useEffect(() => {
    const filtered = users.filter((user) => user.email.toLowerCase().includes(searchQuery.toLowerCase()))
    setFilteredUsers(filtered)
  }, [searchQuery, users])

  return (
    <LayoutWrapper>
      <div className="min-h-screen pb-24 max-w-[430px] mx-auto bg-background">
        <PageHeader title="All Users" />

        <div className="p-4 pb-8">
          {/* Search Bar */}
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search users..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Users List */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-foreground mb-3">
              All Network Managers ({filteredUsers.length})
            </h3>

            {filteredUsers.length > 0 ? (
              filteredUsers.map((user) => (
                <button
                  key={user.email}
                  onClick={() => router.push(`/admin-user-network/${user.email}`)}
                  className="w-full bg-card border border-border rounded-lg p-4 hover:shadow-md transition-shadow text-left"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground">{user.email.split("@")[0].toUpperCase()}</h4>
                      <p className="text-xs text-muted-foreground">{user.email}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground" />
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div className="bg-background p-2 rounded">
                      <div className="font-bold text-foreground">{user.leadCount}</div>
                      <div className="text-muted-foreground">Direct Leads</div>
                    </div>
                    <div className="bg-background p-2 rounded">
                      <div className="font-bold text-foreground">{user.activeMembers}</div>
                      <div className="text-muted-foreground">Active</div>
                    </div>
                    <div className="bg-background p-2 rounded">
                      <div className="font-bold text-foreground">₹{(user.totalEarnings / 100000).toFixed(1)}L</div>
                      <div className="text-muted-foreground">Total</div>
                    </div>
                  </div>
                </button>
              ))
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground">No users found</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </LayoutWrapper>
  )
}
