import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

export function LoginActivityTable() {
  const activities = [
    {
      id: "AUTH-7829",
      wallet: "0x7a23...45df",
      domain: "crypto.id",
      timestamp: "2 minutes ago",
      ip: "192.168.1.1",
      status: "Success",
    },
    {
      id: "AUTH-7828",
      wallet: "0x3f12...87ab",
      domain: "web3.login",
      timestamp: "15 minutes ago",
      ip: "203.0.113.42",
      status: "Success",
    },
    {
      id: "AUTH-7827",
      wallet: "0x9e45...12cd",
      domain: "blockchain.auth",
      timestamp: "32 minutes ago",
      ip: "198.51.100.73",
      status: "Failed",
    },
    {
      id: "AUTH-7826",
      wallet: "0x2d67...90ef",
      domain: "defi.identity",
      timestamp: "1 hour ago",
      ip: "172.16.254.1",
      status: "Success",
    },
    {
      id: "AUTH-7825",
      wallet: "0x8f34...56gh",
      domain: "nft.access",
      timestamp: "2 hours ago",
      ip: "198.51.100.15",
      status: "Success",
    },
  ]

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>ID</TableHead>
          <TableHead>Wallet</TableHead>
          <TableHead>Domain</TableHead>
          <TableHead>Timestamp</TableHead>
          <TableHead>IP Address</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {activities.map((activity) => (
          <TableRow key={activity.id}>
            <TableCell className="font-medium">{activity.id}</TableCell>
            <TableCell>{activity.wallet}</TableCell>
            <TableCell>{activity.domain}</TableCell>
            <TableCell>{activity.timestamp}</TableCell>
            <TableCell>{activity.ip}</TableCell>
            <TableCell>
              <Badge
                variant={activity.status === "Success" ? "outline" : "destructive"}
                className={activity.status === "Success" ? "bg-green-500/10 text-green-500 border-green-500/20" : ""}
              >
                {activity.status}
              </Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
