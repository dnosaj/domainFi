import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

export function LeaseTable() {
  const leases = [
    {
      domain: "crypto.exchange",
      lessee: "0x7a23...45df",
      monthly: "$12,500",
      start: "Jan 15, 2023",
      end: "Jan 15, 2024",
      status: "Active",
    },
    {
      domain: "nft.market",
      lessee: "0x3f12...87ab",
      monthly: "$8,750",
      start: "Mar 1, 2023",
      end: "Mar 1, 2024",
      status: "Active",
    },
    {
      domain: "defi.finance",
      lessee: "0x9e45...12cd",
      monthly: "$7,200",
      start: "Apr 10, 2023",
      end: "Apr 10, 2024",
      status: "Active",
    },
    {
      domain: "meta.world",
      lessee: "0x2d67...90ef",
      monthly: "$5,500",
      start: "May 22, 2023",
      end: "May 22, 2024",
      status: "Active",
    },
    {
      domain: "blockchain.tech",
      lessee: "0x8f34...56gh",
      monthly: "$4,800",
      start: "Jun 5, 2023",
      end: "Jun 5, 2024",
      status: "Expiring Soon",
    },
  ]

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Domain</TableHead>
          <TableHead>Lessee</TableHead>
          <TableHead>Monthly Revenue</TableHead>
          <TableHead>Start Date</TableHead>
          <TableHead>End Date</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {leases.map((lease) => (
          <TableRow key={lease.domain}>
            <TableCell className="font-medium">{lease.domain}</TableCell>
            <TableCell>{lease.lessee}</TableCell>
            <TableCell>{lease.monthly}</TableCell>
            <TableCell>{lease.start}</TableCell>
            <TableCell>{lease.end}</TableCell>
            <TableCell>
              <Badge
                variant={lease.status === "Active" ? "outline" : "secondary"}
                className={
                  lease.status === "Active"
                    ? "bg-green-500/10 text-green-500 border-green-500/20"
                    : "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
                }
              >
                {lease.status}
              </Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
