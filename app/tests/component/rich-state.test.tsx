import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import { LongPressButton } from '@/components/rich/behavior-tools'
import { MediaPlayer } from '@/components/rich/media-player'
import { MetricChart } from '@/components/rich/metric-chart'
import { MarkdownEditor } from '@/components/rich/markdown-editor'

it('cancels a pending long press after the user leaves the page', () => {
  vi.useFakeTimers()
  try {
    const accepted = vi.fn()
    const panel = render(<LongPressButton label="执行" onLongPress={accepted} />)
    fireEvent.pointerDown(screen.getByRole('button'))
    panel.unmount()
    vi.advanceTimersByTime(610)
    expect(accepted).not.toHaveBeenCalled()
  } finally {
    vi.useRealTimers()
  }
})
it('loads the new media source after the preceding source failed', () => {
  const panel = render(<MediaPlayer type="audio" src="/media/a.mp3" label="录音" />)
  fireEvent.error(screen.getByLabelText('录音'))
  panel.rerender(<MediaPlayer type="audio" src="/media/b.mp3" label="录音" />)
  expect(screen.getByLabelText('录音')).toHaveAttribute('src', '/media/b.mp3')
})
it('plots the scale and signs around zero', () => {
  const panel = render(<MetricChart title="变化" points={[
    { label: '甲', value: -100 }, { label: '乙', value: -1 }, { label: '丙', value: 0 }, { label: '丁', value: 50 },
  ]} />)
  const [large, small, zero, positive] = panel.container.querySelectorAll('rect')
  expect(Number(large.getAttribute('height'))).toBeGreaterThan(Number(small.getAttribute('height')))
  expect(Number(zero.getAttribute('height'))).toBe(0)
  expect(large.getAttribute('y')).toBe(small.getAttribute('y'))
  expect(Number(positive.getAttribute('y'))).toBeLessThan(Number(large.getAttribute('y')))
})
it('links each label to its own editor', () => {
  const panel = render(<><MarkdownEditor label="甲" value="A" onChange={() => {}} />
                          <MarkdownEditor label="乙" value="B" onChange={() => {}} /></>)
  const labels = panel.container.querySelectorAll('label')
  expect(labels[1].control).toBe(panel.container.querySelectorAll('textarea')[1])
})
