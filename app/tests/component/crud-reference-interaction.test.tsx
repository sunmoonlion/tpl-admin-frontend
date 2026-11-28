import { fireEvent, render, screen, within } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import { FeedbackProvider, SchemaForm } from '@/components/crud'
import { CrudReference } from '@/components/reference/crud-reference'

it('抽屉内资源区域通过自己的标题命名', () => {
  render(<FeedbackProvider><CrudReference /></FeedbackProvider>)
  fireEvent.click(screen.getByRole('button',{name:'Open details drawer'}))
  const drawer = within(screen.getByRole('dialog'))
  expect(drawer.getByText('Drawer details')).toBeVisible()
  expect(drawer.getByRole('region',{name:'Drawer details'})).toBeVisible()
})
it('参考页按实际页码展示不同资源', () => {
  render(<FeedbackProvider><CrudReference /></FeedbackProvider>)
  const before = screen.getByRole('table').textContent
  fireEvent.click(screen.getByRole('button',{name:'Next'}))
  expect(screen.getByText('2 / 2')).toBeVisible()
  expect(screen.getByRole('table').textContent).not.toBe(before)
})
it('类型为 email 的字段在格式正确后允许提交', () => {
  const submit = vi.fn()
  render(<SchemaForm fields={[{name:'email', label:'Email', type:'email', required:true}]} submitLabel="Save" onSubmit={submit}/>)
  const input = screen.getByLabelText('Email') as HTMLInputElement
  fireEvent.change(input,{target:{value:'not-an-email'}})
  expect(input.validity.typeMismatch).toBe(true)
  fireEvent.click(screen.getByRole('button',{name:'Save'}))
  expect(submit).not.toHaveBeenCalled()
  expect(screen.getByRole('alert')).toBeVisible()
  fireEvent.change(input,{target:{value:'test@example.org'}})
  fireEvent.click(screen.getByRole('button',{name:'Save'}))
  expect(submit).toHaveBeenCalledWith({email:'test@example.org'})
})
