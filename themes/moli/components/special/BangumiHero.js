/**
 * 追番页顶部横幅：海报墙。当前分类的封面斜着铺成四排，一排往左一排往右慢慢走，
 * 左边压暗，放各状态的数量、标题和摘要
 */
const BangumiHero = ({ post, type }) => {
  const statuses = type?.statuses || []
  const covers = statuses.flatMap(s => s.items).map(i => i.cover).filter(Boolean)
  // 每排从不同位置开始取，不够 10 张就重复，避免四排一模一样
  const rows = [0, 1, 2, 3].map(r => {
    if (covers.length === 0) return []
    const start = (r * 5) % covers.length
    let row = [...covers.slice(start), ...covers.slice(0, start)]
    while (row.length < 10) row = [...row, ...row]
    return row.slice(0, 14)
  })
  return (
    <section className='moli-bgm-hero wow fadeInUp'>
      <div className='moli-bgm-wall' aria-hidden='true'>
        {rows.map((row, r) => (
          <div key={r} className={`moli-bgm-wall-row ${r % 2 ? 'is-reverse' : ''}`}>
            {/* 同一排放两遍，滚到一半时接上开头 */}
            {[...row, ...row].map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={i} src={src} alt='' loading='lazy' referrerPolicy='no-referrer' />
            ))}
          </div>
        ))}
      </div>
      <div className='moli-bgm-text'>
        {statuses.length > 0 && (
          <div className='moli-bgm-stats'>
            {statuses.map(s => (
              <span key={s.status}>
                {s.name} {s.items.length}
              </span>
            ))}
          </div>
        )}
        <h1>{post?.title}</h1>
        {post?.summary && <p>{post.summary}</p>}
      </div>
    </section>
  )
}

export default BangumiHero
