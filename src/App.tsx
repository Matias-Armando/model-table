import React from 'react'
import { Button } from './components/ui/button'
import { DataTableDemo } from './demo/data-table-demo'
import DemoPage from './payments/page'
function App() {
  return (
    <div className="">
      <h1 className="text-3xl text-red-600 font-bold underline">
        Hello world!
      </h1>
      <Button>
        Button  
      </Button>
      <DemoPage />
    </div>
  )
}

export default App