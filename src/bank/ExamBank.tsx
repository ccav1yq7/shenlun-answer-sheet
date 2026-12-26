import { useEffect, useRef } from 'react'
import exams from './guangdong.json'
import type { ImportedQuestion } from '../components/QuestionImport'

const pages = import.meta.glob<string>('./*.jpg', { eager: true, import: 'default' })

export function ExamBank({ onChoose, onClose }: {
  onChoose: (question: ImportedQuestion) => void
  onClose: () => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => { dialog.current?.showModal() }, [])
  return <dialog className="question-import" ref={dialog} onClose={onClose} aria-label="历年真题">
    <h2>广东选调生 · 申论真题</h2>
    <p>选择起始题，作答时可切换全卷三题。回忆版可能有错漏。</p>
    {exams.map(({year, title, sections, questions}) => (
      <section key={year} className="exam-entry">
        <strong>{title}</strong>
        <p>{sections.length} 则材料 · {year === 2026 ? '可核对扫描原页，暂无解析' : '附整卷参考答案'}</p>
        <div>{questions.map(({label, prompt, capacity}, questionIndex) =>
          <button className="btn" type="button" key={label} onClick={() => {
            const materials = sections.map(item => item.label + '\n' + item.text).join('\n\n')
            onChoose({ materials, prompt: label + '\n' + prompt, questionIndex,
              paper: { title, materials, sections, questions, bankYear: year } })
          }}>{label} · {year === 2025 && questionIndex === 2 ? '800–1000' : capacity} 字</button>)}</div>
      </section>
    ))}
    <div className="question-import-actions"><button className="btn" onClick={onClose}>取消</button></div>
  </dialog>
}

export function ExamPages({ year }: {year: number}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const label = year === 2026 ? '核对扫描原页' : '查看整卷参考答案'
  return <>
    <button className="btn" onClick={() => dialog.current?.showModal()}>{year} · {label}</button>
    <dialog className="question-import exam-pages" ref={dialog} aria-label={label}
      onClose={() => { if (dialog.current) dialog.current.scrollTop = 0 }}>
      <button className="btn" onClick={() => dialog.current?.close()}>关闭</button>
      {Object.entries(pages).filter(([key]) => key.startsWith('./' + year + '-')).map(([key, src], i) =>
        <img loading="lazy" key={key} src={src} alt={label + ' 第' + (i+1) + '页'} />)}
    </dialog>
  </>
}
