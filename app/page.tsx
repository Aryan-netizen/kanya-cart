import React from 'react'
import Hero from './Compo/Home/Hero'
import Second from './Compo/Home/Second'
import Feature from './Compo/Home/Feature'
import Bento from './Compo/Home/Bento'
import Client from './Compo/Home/Client'
import Update from './Compo/Home/Update'
const page = () => {
  return (
    <main>
        <Hero/>
        <Second/>
        <Feature/>
        <Bento/>
        <Client/>
        <Update/>
    </main>
  )
}

export default page