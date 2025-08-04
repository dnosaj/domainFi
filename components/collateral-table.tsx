import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"

export function CollateralTable() {
  const collaterals = [
    {
      domain: "crypto.exchange",
      owner: "0x7a23...45df",
      collateral: "$250,000",
      domainValue: "$1,250,000",
      ratio: 20,
      progress: 20,
    },
    {
      domain: "nft.market",
      owner: "0x3f12...87ab",
      collateral: "$180,000",
      domainValue: "$600,000",
      ratio: 30,
      progress: 30,
    },
    {
      domain: "defi.finance",
      owner: "0x9e45...12cd",
      collateral: "$120,000",
      domainValue: "$300,000",
      ratio: 40,
      progress: 40,
    },
    {
      domain: "meta.world",
      owner: "0x2d67...90ef",
      collateral: "$90,000",
      domainValue: "$150,000",
      ratio: 60,
      progress: 60,
    },
    {
      domain: "blockchain.tech",
      owner: "0x8f34...56gh",
      collateral: "$75,000",
      domainValue: "$100,000",
      ratio: 75,
      progress: 75,
    },
  ]

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Domain</TableHead>
          <TableHead>Owner</TableHead>
          <TableHead>Collateral</TableHead>
          <TableHead>Domain Value</TableHead>
          <TableHead>Collateral Ratio</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {collaterals.map((collateral) => (
          <TableRow key={collateral.domain}>
            <TableCell className="font-medium">{collateral.domain}</TableCell>
            <TableCell>{collateral.owner}</TableCell>
            <TableCell>{collateral.collateral}</TableCell>
            <TableCell>{collateral.domainValue}</TableCell>
            <TableCell>
              <div className="flex items-center gap-2">
                <Progress value={collateral.progress} className="h-2 w-full max-w-[100px]" />
                <span className="text-sm">{collateral.ratio}%</span>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
