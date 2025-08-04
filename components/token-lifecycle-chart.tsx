"use client"

import { LineChart, Line, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

const data = [
  {
    name: "Jan",
    Minting: 4000,
    Transfers: 2400,
    Leasing: 1800,
    Collateral: 1200,
    Fractional: 900,
    Burns: 300,
  },
  {
    name: "Feb",
    Minting: 3500,
    Transfers: 2800,
    Leasing: 1900,
    Collateral: 1400,
    Fractional: 1100,
    Burns: 350,
  },
  {
    name: "Mar",
    Minting: 4200,
    Transfers: 3100,
    Leasing: 2100,
    Collateral: 1600,
    Fractional: 1300,
    Burns: 400,
  },
  {
    name: "Apr",
    Minting: 5000,
    Transfers: 3400,
    Leasing: 2300,
    Collateral: 1800,
    Fractional: 1500,
    Burns: 450,
  },
  {
    name: "May",
    Minting: 4800,
    Transfers: 3200,
    Leasing: 2200,
    Collateral: 1700,
    Fractional: 1400,
    Burns: 420,
  },
  {
    name: "Jun",
    Minting: 5200,
    Transfers: 3600,
    Leasing: 2400,
    Collateral: 1900,
    Fractional: 1600,
    Burns: 480,
  },
]

export function TokenLifecycleChart() {
  return (
    <ResponsiveContainer width="100%" height={400}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="Minting" stroke="#8884d8" />
        <Line type="monotone" dataKey="Transfers" stroke="#82ca9d" />
        <Line type="monotone" dataKey="Leasing" stroke="#ffc658" />
        <Line type="monotone" dataKey="Collateral" stroke="#ff8042" />
        <Line type="monotone" dataKey="Fractional" stroke="#0088fe" />
        <Line type="monotone" dataKey="Burns" stroke="#ff0000" />
      </LineChart>
    </ResponsiveContainer>
  )
}
