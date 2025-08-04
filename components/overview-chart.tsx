"use client"

import { BarChart, Bar, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

const data = [
  {
    name: "Week 1",
    Minting: 4000,
    Transfers: 2400,
    Leasing: 1800,
    Collateral: 1200,
  },
  {
    name: "Week 2",
    Minting: 3500,
    Transfers: 2800,
    Leasing: 1900,
    Collateral: 1400,
  },
  {
    name: "Week 3",
    Minting: 4200,
    Transfers: 3100,
    Leasing: 2100,
    Collateral: 1600,
  },
  {
    name: "Week 4",
    Minting: 5000,
    Transfers: 3400,
    Leasing: 2300,
    Collateral: 1800,
  },
  {
    name: "Week 5",
    Minting: 4800,
    Transfers: 3200,
    Leasing: 2200,
    Collateral: 1700,
  },
  {
    name: "Week 6",
    Minting: 5200,
    Transfers: 3600,
    Leasing: 2400,
    Collateral: 1900,
  },
]

export function Overview() {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="Minting" fill="#8884d8" />
        <Bar dataKey="Transfers" fill="#82ca9d" />
        <Bar dataKey="Leasing" fill="#ffc658" />
        <Bar dataKey="Collateral" fill="#ff8042" />
      </BarChart>
    </ResponsiveContainer>
  )
}
