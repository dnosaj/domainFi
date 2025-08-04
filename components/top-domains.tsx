import { DollarSign } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"

export function TopDomains() {
  const domains = [
    {
      name: "crypto.com",
      value: "$2.4M",
      change: "+12%",
      positive: true,
      progress: 100,
    },
    {
      name: "nft.io",
      value: "$1.8M",
      change: "+8%",
      positive: true,
      progress: 75,
    },
    {
      name: "defi.finance",
      value: "$1.2M",
      change: "+5%",
      positive: true,
      progress: 50,
    },
    {
      name: "meta.world",
      value: "$980K",
      change: "-3%",
      positive: false,
      progress: 40,
    },
    {
      name: "blockchain.tech",
      value: "$750K",
      change: "+2%",
      positive: true,
      progress: 30,
    },
  ]

  return (
    <div className="space-y-4">
      {domains.map((domain) => (
        <div key={domain.name} className="flex items-center">
          <Avatar className="h-9 w-9 mr-3">
            <AvatarFallback className="bg-primary/10 text-primary">
              {domain.name.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-1">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium leading-none">{domain.name}</p>
              <div className="flex items-center">
                <DollarSign className="mr-1 h-3 w-3 text-muted-foreground" />
                <p className="text-sm font-medium">{domain.value}</p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <Progress value={domain.progress} className="h-2" />
              <p className={`text-xs ${domain.positive ? "text-green-500" : "text-red-500"}`}>{domain.change}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
