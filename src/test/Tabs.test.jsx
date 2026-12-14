import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Tabs from '../components/tabs/Tabs.jsx'

function renderTabs() {
  render(
    <Tabs defaultValue="ingredients">
      <Tabs.List label="Recipe details">
        <Tabs.Tab value="ingredients">Ingredients</Tabs.Tab>
        <Tabs.Tab value="preparation">Preparation</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="ingredients">Eggs and flour</Tabs.Panel>
      <Tabs.Panel value="preparation">Mix and bake</Tabs.Panel>
    </Tabs>,
  )
}

describe('Tabs', () => {
  it('shows the first panel by default', () => {
    renderTabs()

    expect(screen.getByRole('tab', { name: 'Ingredients' })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Eggs and flour')
    expect(screen.queryByText('Mix and bake')).not.toBeInTheDocument()
  })

  it('switches the panel on click', async () => {
    renderTabs()

    await userEvent.click(screen.getByRole('tab', { name: 'Preparation' }))

    expect(screen.getByRole('tab', { name: 'Preparation' })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tab', { name: 'Ingredients' })).toHaveAttribute('aria-selected', 'false')
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Mix and bake')
    expect(screen.queryByText('Eggs and flour')).not.toBeInTheDocument()
  })

  it('switches the panel with the arrow keys', async () => {
    renderTabs()

    screen.getByRole('tab', { name: 'Ingredients' }).focus()
    await userEvent.keyboard('{ArrowRight}')

    expect(screen.getByRole('tab', { name: 'Preparation' })).toHaveFocus()
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Mix and bake')

    await userEvent.keyboard('{ArrowLeft}')

    expect(screen.getByRole('tabpanel')).toHaveTextContent('Eggs and flour')
  })
})
