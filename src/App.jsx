import Section from './features/usecontext-e1/components/Section'
import Heading from './features/usecontext-e1/components/Heading'
import { Component1 } from './features/usecontext-e2/components/Component1'
import './App.css'

function App() {

  return (
    <>
      <section className='container'>
        <Section >
          <Heading>Title</Heading>
          <Section>
            <Heading >Heading</Heading>
            <Heading >Heading</Heading>
            <Heading >Heading</Heading>
              <Section >
                  <Heading >Sub-heading</Heading>
                  <Heading >Sub-heading</Heading>
                  <Heading >Sub-heading</Heading>
                  <Section>
                        <Heading >Sub-sub-heading</Heading>
                        <Heading >Sub-sub-heading</Heading>
                        <Heading >Sub-sub-heading</Heading>
                        <Heading >Sub-sub-heading</Heading>
                  </Section>
              </Section>
          </Section>
        </Section>
      </section>

      <section id="spacer"></section>

      <section className='container'>
          <Component1 />
      </section>

      
      <section id="spacer"></section>
    </>
  )
}

export default App
