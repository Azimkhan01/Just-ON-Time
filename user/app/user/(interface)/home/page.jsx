import ReportViolation from '@/components/ReportViolation'
import Self from '@/components/Self'
import React from 'react'

function page() {
  return (
    <section className='w-full min-h-screen'>
        <ReportViolation/>
        <Self/>
    </section>
  )
}

export default page