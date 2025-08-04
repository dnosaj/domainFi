import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

export function AbuseReportsTable() {
  const reports = [
    {
      id: "AR-1234",
      domain: "fake-crypto.exchange",
      reportType: "Phishing",
      reportedBy: "EnCirca",
      dateReported: "Jun 10, 2023",
      status: "Under Review",
    },
    {
      id: "AR-1233",
      domain: "scam-nft.market",
      reportType: "Fraud",
      reportedBy: "Identity Digital",
      dateReported: "Jun 8, 2023",
      status: "Under Review",
    },
    {
      id: "AR-1232",
      domain: "malware.tech",
      reportType: "Malware",
      reportedBy: "Avalanche",
      dateReported: "Jun 5, 2023",
      status: "Resolved",
    },
    {
      id: "AR-1231",
      domain: "illegal-content.world",
      reportType: "Illegal Content",
      reportedBy: "User Report",
      dateReported: "Jun 2, 2023",
      status: "Resolved",
    },
    {
      id: "AR-1230",
      domain: "trademark-infringement.com",
      reportType: "Trademark",
      reportedBy: "Legal Dept",
      dateReported: "May 28, 2023",
      status: "Rejected",
    },
  ]

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Report ID</TableHead>
          <TableHead>Domain</TableHead>
          <TableHead>Report Type</TableHead>
          <TableHead>Reported By</TableHead>
          <TableHead>Date Reported</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {reports.map((report) => (
          <TableRow key={report.id}>
            <TableCell className="font-medium">{report.id}</TableCell>
            <TableCell>{report.domain}</TableCell>
            <TableCell>{report.reportType}</TableCell>
            <TableCell>{report.reportedBy}</TableCell>
            <TableCell>{report.dateReported}</TableCell>
            <TableCell>
              <Badge
                variant={
                  report.status === "Resolved"
                    ? "outline"
                    : report.status === "Under Review"
                      ? "secondary"
                      : "destructive"
                }
                className={
                  report.status === "Resolved"
                    ? "bg-green-500/10 text-green-500 border-green-500/20"
                    : report.status === "Under Review"
                      ? "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
                      : ""
                }
              >
                {report.status}
              </Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
