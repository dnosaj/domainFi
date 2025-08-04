import { AlertCircle, ArrowDown, ArrowUp, FileCheck, FileWarning, ShieldCheck, Vote } from "lucide-react"
import Link from "next/link"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DateRangePicker } from "@/components/date-range-picker"
import { DNSSyncTable } from "@/components/dns-sync-table"
import { AbuseReportsTable } from "@/components/abuse-reports-table"
import { GovernanceProposalsTable } from "@/components/governance-proposals-table"

export default function CompliancePage() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Compliance & Governance</h1>
        <div className="flex items-center gap-2">
          <DateRangePicker />
          <Button>
            <span>Export Data</span>
          </Button>
        </div>
      </div>

      <Alert variant="destructive" className="border-red-500/50 bg-red-500/10">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Critical Compliance Alert</AlertTitle>
        <AlertDescription>
          5 domains have failed DNS lifecycle sync in the last 24 hours.{" "}
          <Link href="#dns-sync" className="underline">
            View details
          </Link>
        </AlertDescription>
      </Alert>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">DNS Sync Success Rate</CardTitle>
            <FileCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">99.2%</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-red-500 flex items-center">
                <ArrowDown className="mr-1 h-4 w-4" />
                -0.5%
              </span>{" "}
              from last week
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Abuse Reports</CardTitle>
            <FileWarning className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-500 flex items-center">
                <ArrowDown className="mr-1 h-4 w-4" />
                -25%
              </span>{" "}
              from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Open Governance Proposals</CardTitle>
            <Vote className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-500 flex items-center">
                <ArrowUp className="mr-1 h-4 w-4" />
                +2
              </span>{" "}
              from last week
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Continuity Events</CardTitle>
            <ShieldCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-red-500 flex items-center">
                <ArrowUp className="mr-1 h-4 w-4" />
                +1
              </span>{" "}
              from last week
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="dns-sync">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="dns-sync" id="dns-sync">
              DNS Lifecycle Sync
            </TabsTrigger>
            <TabsTrigger value="abuse">Abuse Reports</TabsTrigger>
            <TabsTrigger value="governance">Governance Proposals</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="dns-sync" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>DNS Lifecycle Sync Status</CardTitle>
              <CardDescription>Synchronization status between DNS registrations and blockchain tokens</CardDescription>
            </CardHeader>
            <CardContent>
              <DNSSyncTable />
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">
                View All DNS Sync Events
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="abuse" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Abuse Reports & Resolutions</CardTitle>
              <CardDescription>Reported domain abuse cases and their resolution status</CardDescription>
            </CardHeader>
            <CardContent>
              <AbuseReportsTable />
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">
                View All Abuse Reports
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="governance" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Governance Proposals</CardTitle>
              <CardDescription>Active and recent governance proposals for the DomainFi ecosystem</CardDescription>
            </CardHeader>
            <CardContent>
              <GovernanceProposalsTable />
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">
                View All Governance Proposals
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
