import { ENDINGS, fillCard } from '../../config/endings.data'
import { useRecords } from '../../state/recordsStore'

interface Props {
  onBack: () => void
}

/** 見たエンディングの一覧。未達成は ？？？ とヒントだけ出す。 */
export function GalleryScreen({ onBack }: Props) {
  const records = useRecords((s) => s.records)

  /*
    取りやめたエンディングを見ている記録が残っていることがある。
    いまある分だけを数に入れないと「5 / 4」のような表示になってしまう。
  */
  const ids = new Set(ENDINGS.map((e) => e.id))
  const seen = new Set(records.seenEndings.filter((id) => ids.has(id)))

  return (
    <div className="panel">
      <h2 className="panel-title">記録</h2>

      <dl className="stat-grid">
        <div>
          <dt>プレイ</dt>
          <dd>{records.plays}</dd>
        </div>
        <div>
          <dt>クリア</dt>
          <dd>{records.escapes}</dd>
        </div>
        <div>
          <dt>最少リセット</dt>
          <dd>{records.bestLoops === null ? '—' : records.bestLoops}</dd>
        </div>
        <div>
          <dt>エンディング</dt>
          <dd>
            {seen.size} / {ENDINGS.length}
          </dd>
        </div>
      </dl>

      <ul className="ending-list">
        {ENDINGS.map((e) => {
          const found = seen.has(e.id)
          return (
            <li key={e.id} className={found ? 'ending-row found' : 'ending-row'}>
              <span className="ending-name">{found ? e.title : '？？？'}</span>
              {/* 見たものは最後の一文を、まだのものはヒントを出す */}
              <span className="ending-hint">
                {found ? fillCard(e.cards[e.cards.length - 1].text) : e.hint}
              </span>
            </li>
          )
        })}
      </ul>

      <button type="button" className="primary-button" onClick={onBack}>
        戻る
      </button>
    </div>
  )
}
