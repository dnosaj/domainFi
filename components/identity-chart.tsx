"use client"

import { AreaChart, Area, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

const data = [
  {
    name: "Mon",
    "Active Wallets": 3200,
    "Successful Logins": 2800,
    "Failed Logins": 45,
  },
  {
    name: "Tue",
    "Active Wallets": 3500,
    "Successful Logins": 3100,
    "Failed Logins": 52,
  },
  {
    name: "Wed",
    "Active Wallets": 3800,
    "Successful Logins": 3400,
    "Failed Logins": 58,
  },
  {
    name: "Thu",
    "Active Wallets": 4100,
    "Successful Logins": 3700,
    "Failed Logins": 62,
  },
  {
    name: "Fri",
    "Active Wallets": 4300,
    "Successful Logins": 3900,
    "Failed Logins": 65,
  },
  {
    name: "Sat",
    "Active Wallets": 3900,
    "Successful Logins": 3500,
    "Failed Logins": 48,
  },
  {
    name: "Sun",
    "Active Wallets": 3600,
    "Successful Logins": 3200,
    "Failed Logins": 42,
  },
]

export function IdentityChart() {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <AreaChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Area type="monotone" dataKey="Active Wallets" stackId="1" stroke="#8884d8" fill="#8884d8" />
        <Area type="monotone" dataKey="Successful Logins" stackId="2" stroke="#82ca9d" fill="#82ca9d" />
        <Area type="monotone" dataKey="Failed Logins" stackId="3" stroke="#ffc658" fill="#ffc658" />
      </AreaChart>
    </ResponsiveContainer>
  )
}
