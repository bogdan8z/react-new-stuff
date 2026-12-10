import Section from './features/usecontext-e1/components/Section'
import Heading from './features/usecontext-e1/components/Heading'
import { Component1 } from './features/usecontext-e2/components/Component1'
import Tasks from './features/usereducer-s1/components/Tasks.jsx'
import TasksReducer from './features/usereducer-s1/components/TasksReducer.jsx'
import { UserProfile } from './features/usecontext-s1/components/UserProfile.tsx'
import SyncedInputs from './features/sharing-state-ex-1/components/SyncedInputs.jsx'
import FilterableList from './features/sharing-state-ex-2/components/FilterableList.jsx'
import './App.css'

function App() {
  const styles = {
    main: {
      padding: '20px',
    },
    title: {
      color: '#5C6AC4'
    },
  }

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

      <section className='container'>
         <h1 style={styles.title}>Hello, Reducer!</h1>      
         <TasksReducer />
        <Tasks />      
      </section>
      <section id="spacer"></section>

      <section className='container'>
          <UserProfile id="2" />
      </section>
      <section id="spacer"></section>
      
      <section className='container'>
          <SyncedInputs />
      </section>
      <section id="spacer"></section>

        <section className='container'>
          <FilterableList />
      </section>
      <section id="spacer"></section>
    </>
  )
}

export default App
