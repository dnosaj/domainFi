import { ArrowDown, ArrowUp, CalendarClock, Coins, DollarSign, Layers } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DateRangePicker } from "@/components/date-range-picker"
import { TokenLifecycleChart } from "@/components/token-lifecycle-chart"
import { CollateralTable } from "@/components/collateral-table"
import { LeaseTable } from "@/components/lease-table"
import { FractionalTable } from "@/components/fractional-table"

export default function TokenLifecyclePage() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Token Lifecycle & Financials</h1>
        <div className="flex items-center gap-2">
          <DateRangePicker />
          <Button>
            <span>Export Data</span>
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Lease Contracts</CardTitle>
            <CalendarClock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3,842</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-500 flex items-center">
                <ArrowUp className="mr-1 h-4 w-4" />
                +12.5%
              </span>{" "}
              from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Collateral Locked</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$8.2M</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-500 flex items-center">
                <ArrowUp className="mr-1 h-4 w-4" />
                +5.3%
              </span>{" "}
              from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Fractionally Owned Domains</CardTitle>
            <Layers className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,245</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-500 flex items-center">
                <ArrowUp className="mr-1 h-4 w-4" />
                +18.7%
              </span>{" "}
              from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Lease Revenue</CardTitle>
            <Coins className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$425K</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-red-500 flex items-center">
                <ArrowDown className="mr-1 h-4 w-4" />
                -2.1%
              </span>{" "}
              from last month
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Transaction Trends</CardTitle>
          <CardDescription>Time-series analysis of token lifecycle operations</CardDescription>
        </CardHeader>
        <CardContent>
          <TokenLifecycleChart />
        </CardContent>
      </Card>

      <Tabs defaultValue="leasing">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="leasing">Leasing</TabsTrigger>
            <TabsTrigger value="collateral">Collateralization</TabsTrigger>
            <TabsTrigger value="fractional">Fractional Ownership</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="leasing" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Active Lease Contracts</CardTitle>
              <CardDescription>Details of current domain lease agreements</CardDescription>
            </CardHeader>
            <CardContent>
              <LeaseTable />
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">
                View All Leases
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="collateral" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Collateralized Domains</CardTitle>
              <CardDescription>Domains with active collateral backing</CardDescription>
            </CardHeader>
            <CardContent>
              <CollateralTable />
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">
                View All Collateral
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="fractional" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Fractionally Owned Domains</CardTitle>
              <CardDescription>Domains with multiple ownership shares</CardDescription>
            </CardHeader>
            <CardContent>
              <FractionalTable />
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">
                View All Fractional Domains
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
