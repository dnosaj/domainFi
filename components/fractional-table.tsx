import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export function FractionalTable() {
  const fractionals = [
    {
      domain: "crypto.exchange",
      totalShares: "1,000",
      owners: "12",
      avgShareSize: "83.3",
      totalValue: "$1,250,000",
      sharePrice: "$1,250",
    },
    {
      domain: "nft.market",
      totalShares: "500",
      owners: "8",
      avgShareSize: "62.5",
      totalValue: "$600,000",
      sharePrice: "$1,200",
    },
    {
      domain: "defi.finance",
      totalShares: "1,000",
      owners: "24",
      avgShareSize: "41.7",
      totalValue: "$300,000",
      sharePrice: "$300",
    },
    {
      domain: "meta.world",
      totalShares: "100",
      owners: "5",
      avgShareSize: "20",
      totalValue: "$150,000",
      sharePrice: "$1,500",
    },
    {
      domain: "blockchain.tech",
      totalShares: "200",
      owners: "15",
      avgShareSize: "13.3",
      totalValue: "$100,000",
      sharePrice: "$500",
    },
  ]

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Domain</TableHead>
          <TableHead>Total Shares</TableHead>
          <TableHead>Number of Owners</TableHead>
          <TableHead>Avg. Share Size</TableHead>
          <TableHead>Total Value</TableHead>
          <TableHead>Share Price</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {fractionals.map((fractional) => (
          <TableRow key={fractional.domain}>
            <TableCell className="font-medium">{fractional.domain}</TableCell>
            <TableCell>{fractional.totalShares}</TableCell>
            <TableCell>{fractional.owners}</TableCell>
            <TableCell>{fractional.avgShareSize}</TableCell>
            <TableCell>{fractional.totalValue}</TableCell>
            <TableCell>{fractional.sharePrice}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
