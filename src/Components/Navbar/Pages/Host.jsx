import React from 'react'
import Container from '../../Container/Container'
import Host1 from '../../HostPage/Host1'
import Logo from '../../CommonHome/Logo'
import Host2 from '../../HostPage/Host2'
import Vlog from '../../HostPage/Vlog/Vlog'
import Card from '../../HostPage/Card'
import Episode from '../../CommonAboutSection/Episode'
import Story from '../../HostPage/Story'

const Host = () => {
  return (
    <div className="">
      <Container>
        <Host1></Host1>
        <Logo></Logo>
        <Host2></Host2>
        <Vlog></Vlog>
        <Card></Card>
        <Story></Story>
        <Episode></Episode>
      </Container>
    </div>
  )
}

export default Host
