import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

export function RecentTransactions() {
  const transactions = [
    {
      id: "TX-7829",
      domain: "metaverse.io",
      type: "Mint",
      status: "Completed",
      time: "2 minutes ago",
      value: "$12,500",
    },
    {
      id: "TX-7828",
      domain: "defi.finance",
      type: "Transfer",
      status: "Completed",
      time: "15 minutes ago",
      value: "$8,200",
    },
    {
      id: "TX-7827",
      domain: "nft.world",
      type: "Lease",
      status: "Pending",
      time: "32 minutes ago",
      value: "$450/mo",
    },
    {
      id: "TX-7826",
      domain: "crypto.com",
      type: "Collateral",
      status: "Completed",
      time: "1 hour ago",
      value: "$25,000",
    },
    {
      id: "TX-7825",
      domain: "web3.dev",
      type: "Fractional",
      status: "Failed",
      time: "2 hours ago",
      value: "$3,750",
    },
  ]

  return (
    <div className="space-y-4">
      {transactions.map((transaction) => (
        <div key={transaction.id} className="flex items-center justify-between">
          <div className="flex items-center">
            <Avatar className="h-9 w-9 mr-3">
              <AvatarFallback className="bg-primary/10 text-primary">
                {transaction.domain.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-medium">{transaction.domain}</p>
              <div className="flex items-center gap-2">
                <p className="text-xs text-muted-foreground">{transaction.id}</p>
                <p className="text-xs text-muted-foreground">{transaction.time}</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge
              variant={
                transaction.status === "Completed"
                  ? "outline"
                  : transaction.status === "Pending"
                    ? "secondary"
                    : "destructive"
              }
              className={transaction.status === "Completed" ? "bg-green-500/10 text-green-500 border-green-500/20" : ""}
            >
              {transaction.type}
            </Badge>
            <p className="text-sm font-medium">{transaction.value}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
