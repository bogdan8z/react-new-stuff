import Section from './features/usecontext-e1/components/Section'
import Heading from './features/usecontext-e1/components/Heading'
import './App.css'

function App() {
 

  return (
    <>
      <section>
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

      <div className="ticks"></div>

      <section>
      
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
