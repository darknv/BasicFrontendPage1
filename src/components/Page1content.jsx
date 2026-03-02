import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Page1content = () => {
  return (
    <div className='flex justify-between'>
        <LeftContent/>
        <RightContent/>
    </div>
  )
}

export default Page1content