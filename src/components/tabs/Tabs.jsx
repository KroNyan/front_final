import { createContext, useContext, useId, useRef, useState } from 'react'
import styles from './Tabs.module.css'

const TabsContext = createContext(null)

function useTabs() {
  const context = useContext(TabsContext)
  if (context === null) {
    throw new Error('Tabs.List, Tabs.Tab and Tabs.Panel must be used inside <Tabs>')
  }
  return context
}

// <Tabs> keeps the selected value and shares it with its parts through context.
export default function Tabs({ defaultValue, children }) {
  const [selected, setSelected] = useState(defaultValue)
  const baseId = useId()

  return (
    <TabsContext.Provider value={{ selected, setSelected, baseId }}>
      {children}
    </TabsContext.Provider>
  )
}

function TabList({ label, children }) {
  const listRef = useRef(null)

  // Arrow keys, Home and End move between the tabs.
  function handleKeyDown(event) {
    const tabs = Array.from(listRef.current.querySelectorAll('[role="tab"]'))
    const current = tabs.indexOf(document.activeElement)
    if (current === -1) return

    let next = null
    if (event.key === 'ArrowRight') next = (current + 1) % tabs.length
    if (event.key === 'ArrowLeft') next = (current - 1 + tabs.length) % tabs.length
    if (event.key === 'Home') next = 0
    if (event.key === 'End') next = tabs.length - 1
    if (next === null) return

    event.preventDefault()
    tabs[next].focus()
    tabs[next].click() // selects the tab we just focused
  }

  return (
    <div
      ref={listRef}
      className={styles.list}
      role="tablist"
      aria-label={label}
      onKeyDown={handleKeyDown}
    >
      {children}
    </div>
  )
}

function Tab({ value, children }) {
  const { selected, setSelected, baseId } = useTabs()
  const isSelected = selected === value

  return (
    <button
      type="button"
      role="tab"
      id={`${baseId}-tab-${value}`}
      aria-selected={isSelected}
      aria-controls={`${baseId}-panel-${value}`}
      // Only the selected tab is in the Tab key order; arrows move between tabs.
      tabIndex={isSelected ? 0 : -1}
      className={isSelected ? `${styles.tab} ${styles.selected}` : styles.tab}
      onClick={() => setSelected(value)}
    >
      {children}
    </button>
  )
}

function Panel({ value, children }) {
  const { selected, baseId } = useTabs()
  if (selected !== value) return null

  return (
    <div
      role="tabpanel"
      id={`${baseId}-panel-${value}`}
      aria-labelledby={`${baseId}-tab-${value}`}
      className={styles.panel}
      tabIndex={0}
    >
      {children}
    </div>
  )
}

Tabs.List = TabList
Tabs.Tab = Tab
Tabs.Panel = Panel
