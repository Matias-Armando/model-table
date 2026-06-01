



import { useEffect, useState } from "react"
import { columns, Payment } from "./columns"
import { DataTable } from "./data-table"

export default function DemoPage() {
  const [data, setData] = useState<Payment[]>([])

  useEffect(() => {
    async function getData() {
      // Simulação API
      const result: Payment[] = [
        {
          id: "728ed52f",
          amount: 100,
          status: "pending",
          email: "m@example.com",
        },
        {
          id: "728ed52f",
          amount: 200,
          status: "processing",
          email: "j@example.com",
        },
        {
          id: "728ed52f",
          amount: 300,
          status: "success",
          email: "s@example.com",
        },
        
      ]

      setData(result)
    }

    getData()
  }, [])

  return (
    <div className="container mx-auto py-10">
      <DataTable columns={columns} data={data} />
    </div>
  )
}
// import { columns, Payment } from "./columns"
// import { DataTable } from "./data-table"
 
// async function getData(): Promise<Payment[]> {
//   // Fetch data from your API here.
//   return [
//     {
//       id: "728ed52f",
//       amount: 100,
//       status: "pending",
//       email: "m@example.com",
//     },
//     // ...
//   ]
// }
 
// export default async function DemoPage() {
//   const data = await getData()
 
//   return (
//     <div className="container mx-auto py-10">
//       <DataTable columns={columns} data={data} />
//     </div>
//   )
// }