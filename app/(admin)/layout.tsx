import React from 'react'

const AdminLayout = ({children}: {children: React.ReactNode}) => {
  return (
    <>
        <h1 className='text-purple-950 text-3xl p-4 bg-white'>this is admin layout</h1>
        <div>{children}</div>
    </>
  )
}

export default AdminLayout