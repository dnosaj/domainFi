import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

export function GovernanceProposalsTable() {
  const proposals = [
    {
      id: "PROP-42",
      title: "Increase Collateral Requirements",
      proposer: "0x7a23...45df",
      dateProposed: "Jun 8, 2023",
      votingEnds: "Jun 15, 2023",
      forVotes: 65,
      againstVotes: 35,
      status: "Open",
    },
    {
      id: "PROP-41",
      title: "Add New TLD Support (.dao)",
      proposer: "0x3f12...87ab",
      dateProposed: "Jun 5, 2023",
      votingEnds: "Jun 12, 2023",
      forVotes: 78,
      againstVotes: 22,
      status: "Open",
    },
    {
      id: "PROP-40",
      title: "Modify Lease Contract Terms",
      proposer: "0x9e45...12cd",
      dateProposed: "Jun 1, 2023",
      votingEnds: "Jun 8, 2023",
      forVotes: 52,
      againstVotes: 48,
      status: "Open",
    },
    {
      id: "PROP-39",
      title: "Implement Fractional Ownership v2",
      proposer: "0x2d67...90ef",
      dateProposed: "May 25, 2023",
      votingEnds: "Jun 1, 2023",
      forVotes: 82,
      againstVotes: 18,
      status: "Passed",
    },
    {
      id: "PROP-38",
      title: "Reduce Transaction Fees",
      proposer: "0x8f34...56gh",
      dateProposed: "May 18, 2023",
      votingEnds: "May 25, 2023",
      forVotes: 35,
      againstVotes: 65,
      status: "Rejected",
    },
  ]

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>ID</TableHead>
          <TableHead>Title</TableHead>
          <TableHead>Proposer</TableHead>
          <TableHead>Date Proposed</TableHead>
          <TableHead>Voting Status</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {proposals.map((proposal) => (
          <TableRow key={proposal.id}>
            <TableCell className="font-medium">{proposal.id}</TableCell>
            <TableCell>{proposal.title}</TableCell>
            <TableCell>{proposal.proposer}</TableCell>
            <TableCell>{proposal.dateProposed}</TableCell>
            <TableCell>
              <div className="flex flex-col gap-1">
                <div className="flex justify-between text-xs">
                  <span>For: {proposal.forVotes}%</span>
                  <span>Against: {proposal.againstVotes}%</span>
                </div>
                <Progress value={proposal.forVotes} className="h-2" />
              </div>
            </TableCell>
            <TableCell>
              <Badge
                variant={
                  proposal.status === "Passed" ? "outline" : proposal.status === "Open" ? "secondary" : "destructive"
                }
                className={
                  proposal.status === "Passed"
                    ? "bg-green-500/10 text-green-500 border-green-500/20"
                    : proposal.status === "Open"
                      ? "bg-blue-500/10 text-blue-500 border-blue-500/20"
                      : ""
                }
              >
                {proposal.status}
              </Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
