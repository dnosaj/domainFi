import { Progress } from "@/components/ui/progress"

export function TopSSODomains() {
  const domains = [
    {
      name: "crypto.id",
      logins: "12,458",
      percentage: 18.5,
      progress: 100,
    },
    {
      name: "web3.login",
      logins: "8,932",
      percentage: 13.2,
      progress: 71,
    },
    {
      name: "blockchain.auth",
      logins: "7,845",
      percentage: 11.6,
      progress: 63,
    },
    {
      name: "defi.identity",
      logins: "6,721",
      percentage: 10.0,
      progress: 54,
    },
    {
      name: "nft.access",
      logins: "5,843",
      percentage: 8.7,
      progress: 47,
    },
    {
      name: "meta.id",
      logins: "4,932",
      percentage: 7.3,
      progress: 39,
    },
    {
      name: "token.auth",
      logins: "3,845",
      percentage: 5.7,
      progress: 31,
    },
    {
      name: "wallet.connect",
      logins: "3,254",
      percentage: 4.8,
      progress: 26,
    },
    {
      name: "dao.login",
      logins: "2,932",
      percentage: 4.3,
      progress: 23,
    },
    {
      name: "eth.identity",
      logins: "2,543",
      percentage: 3.8,
      progress: 21,
    },
  ]

  return (
    <div className="space-y-4">
      {domains.map((domain) => (
        <div key={domain.name} className="flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-sm font-medium leading-none">{domain.name}</p>
            <p className="text-xs text-muted-foreground">{domain.logins} logins</p>
          </div>
          <div className="flex items-center gap-2">
            <Progress value={domain.progress} className="h-2 w-[100px]" />
            <span className="text-xs text-muted-foreground w-12 text-right">{domain.percentage}%</span>
          </div>
        </div>
      ))}
    </div>
  )
}
