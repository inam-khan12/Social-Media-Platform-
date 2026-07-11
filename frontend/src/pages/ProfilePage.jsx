import React from 'react'
import { useParams } from 'react-router-dom'

const ProfilePage = () => {
  const id = useParams();
  return (
    <div>
      ptofile page ID : {id}
    </div>
  )
}

export default ProfilePage
