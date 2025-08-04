import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

export function DNSSyncTable() {
  const syncEvents = [
    {
      domain: "crypto.exchange",
      dnsStatus: "Registered",
      blockchainStatus: "Minted",
      lastSync: "2 hours ago",
      nextRenewal: "Jan 15, 2024",
      syncStatus: "Synced",
    },
    {
      domain: "nft.market",
      dnsStatus: "Registered",
      blockchainStatus: "Minted",
      lastSync: "4 hours ago",
      nextRenewal: "Mar 1, 2024",
      syncStatus: "Synced",
    },
    {
      domain: "defi.finance",
      dnsStatus: "Expired",
      blockchainStatus: "Minted",
      lastSync: "1 day ago",
      nextRenewal: "Expired",
      syncStatus: "Out of Sync",
    },
    {
      domain: "meta.world",
      dnsStatus: "Registered",
      blockchainStatus: "Minted",
      lastSync: "12 hours ago",
      nextRenewal: "May 22, 2024",
      syncStatus: "Synced",
    },
    {
      domain: "blockchain.tech",
      dnsStatus: "Renewed",
      blockchainStatus: "Not Updated",
      lastSync: "2 days ago",
      nextRenewal: "Jun 5, 2025",
      syncStatus: "Out of Sync",
    },
  ]

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Domain</TableHead>
          <TableHead>DNS Status</TableHead>
          <TableHead>Blockchain Status</TableHead>
          <TableHead>Last Sync</TableHead>
          <TableHead>Next Renewal</TableHead>
          <TableHead>Sync Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {syncEvents.map((event) => (
          <TableRow key={event.domain}>
            <TableCell className="font-medium">{event.domain}</TableCell>
            <TableCell>{event.dnsStatus}</TableCell>
            <TableCell>{event.blockchainStatus}</TableCell>
            <TableCell>{event.lastSync}</TableCell>
            <TableCell>{event.nextRenewal}</TableCell>
            <TableCell>
              <Badge
                variant={event.syncStatus === "Synced" ? "outline" : "destructive"}
                className={event.syncStatus === "Synced" ? "bg-green-500/10 text-green-500 border-green-500/20" : ""}
              >
                {event.syncStatus}
              </Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
