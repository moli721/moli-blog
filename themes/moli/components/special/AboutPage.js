import LazyImage from '@/components/LazyImage'
import NotionPage from '@/components/NotionPage'
import SmartLink from '@/components/SmartLink'
import { siteConfig } from '@/lib/config'
import { useEffect, useState } from 'react'
import CONFIG from '../../config'
import { groupBangumi } from '../../lib/bangumi'
import { getPageCollection } from '../../lib/notionCollection'
import { useBangumi } from './BangumiPage'
import { thumbOf } from './Shared'

/**
 * 关于页（参考 AnZhiYu 的关于页）：头像两边挂标签，下面是一块块卡片拼起来，最后是页面正文。
 * 文字内容在配置中心 MOLI_ABOUT（JSON）里改：tags（头像右边的标签；左边用 HEO_INFOCARD_GREETINGS）、
 * intro、pursuit、slogan、motto、specialty、profile。哪项没填，对应的卡片就不显示。
 * 番剧和游戏读 Bangumi，图片集读相册页，装备读装备页，访问量用 vercount。
 */
const AboutPage = props => {
  const { post, siteInfo } = props
  const about = siteConfig('MOLI_ABOUT', null, CONFIG) || {}
  return (
    <div id='moli-about'>
      <AboutHero siteInfo={siteInfo} about={about} />
      <div className='moli-about-grid'>
        <IntroCard about={about} />
        <PursuitCard words={about.pursuit} />
        <SloganCard text={about.slogan} />
        <SkillsCard />
        <StatsCard {...props} />
        <ProfileCard items={about.profile} />
        <MottoCard text={about.motto || siteInfo?.description} />
        <SpecialtyCard lines={about.specialty} />
        <BangumiCard typeId={4} label='爱好游戏' wide />
        <BangumiCard typeId={2} label='爱好番剧' />
        <AlbumCard />
        <EquipmentCard />
      </div>
      <section className='moli-card moli-notes wow fadeInUp mt-4 p-5 md:p-10'>
        <NotionPage post={post} />
      </section>
    </div>
  )
}

/**
 * 顶部：头像居中，左右各一列标签（AnZhiYu 的样子），下面是「关于我」和签名
 */
const AboutHero = ({ siteInfo, about }) => {
  const greetings = siteConfig('HEO_INFOCARD_GREETINGS', null, CONFIG) || []
  const left = greetings.slice(1)
  const right = about.tags || []
  const status = siteConfig('MOLI_INFO_CARD_STATUS', null, CONFIG)
  return (
    <section className='moli-about-hero wow fadeInUp'>
      <div className='moli-about-top'>
        <ul className='moli-about-tags is-left'>
          {left.map(tag => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <div className='moli-about-avatar'>
          <LazyImage src={siteInfo?.icon} priority alt={siteConfig('AUTHOR')} />
          {status && <span className='moli-about-status'>{status}</span>}
        </div>
        <ul className='moli-about-tags is-right'>
          {right.map(tag => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>
      <h1 className='moli-about-title'>关于我</h1>
      {siteConfig('BIO') && <p className='moli-about-bio'>{siteConfig('BIO')}</p>}
    </section>
  )
}

const Label = ({ children }) => <div className='moli-about-label'>{children}</div>

const IntroCard = ({ about }) => {
  const socials = [
    { href: siteConfig('CONTACT_GITHUB'), icon: 'fab fa-github', name: 'GitHub' },
    { href: siteConfig('CONTACT_BILIBILI'), icon: 'fab fa-bilibili', name: 'Bilibili' },
    { href: siteConfig('HEO_INFO_CARD_URL3', null, CONFIG), icon: 'fas fa-house', name: '主页' }
  ].filter(s => s.href)
  return (
    <section className='moli-about-card moli-about-intro wow fadeInUp'>
      <div className='moli-about-hello'>你好，很高兴认识你 👋</div>
      <div className='moli-about-name'>我叫 {siteConfig('AUTHOR')}</div>
      {about.intro && <div className='moli-about-desc'>{about.intro}</div>}
      {socials.length > 0 && (
        <div className='moli-about-socials'>
          {socials.map(s => (
            <a key={s.name} href={s.href} target='_blank' rel='noopener noreferrer' title={s.name} aria-label={s.name}>
              <i className={s.icon} />
            </a>
          ))}
        </div>
      )}
    </section>
  )
}

/**
 * 追求：「源于 热爱而去 感受」后面的词每 2.5 秒换一个
 */
const PursuitCard = ({ words = [] }) => {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    if (words.length < 2) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const timer = setInterval(() => setIndex(i => (i + 1) % words.length), 2500)
    return () => clearInterval(timer)
  }, [words.length])
  if (words.length === 0) return null
  return (
    <section className='moli-about-card moli-about-pursuit wow fadeInUp'>
      <Label>追求</Label>
      <div className='moli-about-big'>
        源于
        <br />
        热爱而去 感受
      </div>
      <div className='moli-about-word' aria-live='off'>
        <span key={index}>{words[index]}</span>
      </div>
    </section>
  )
}

const SLOGAN_COLORS = ['#3b5bdb', '#1c7ed6', '#f08c00', '#fcc419', '#e64980', '#4263eb', '#12b886']

/**
 * 一句大号彩色的话（参考里的 Live it Up!），每个字母换一种颜色
 */
const SloganCard = ({ text }) => {
  if (!text) return null
  let n = 0
  return (
    <section className='moli-about-card moli-about-slogan wow fadeInUp' aria-label={text}>
      <div aria-hidden='true'>
        {[...text].map((ch, i) =>
          ch === ' ' ? (
            <span key={i} className='is-space' />
          ) : (
            <span key={i} style={{ color: SLOGAN_COLORS[n++ % SLOGAN_COLORS.length] }}>
              {ch}
            </span>
          )
        )}
      </div>
    </section>
  )
}

/**
 * 技能：首页图标墙用的工具图标（HEO_GROUP_ICONS），两行方块左右慢慢滚动
 */
const SkillsCard = () => {
  const pairs = siteConfig('HEO_GROUP_ICONS', null, CONFIG) || []
  const rows = [
    pairs.map(p => ({ title: p.title_1, img: p.img_1, color: p.color_1 })),
    pairs.map(p => ({ title: p.title_2, img: p.img_2, color: p.color_2 }))
  ].map(row => row.filter(i => i.title && i.img))
  if (rows[0].length === 0) return null
  return (
    <section className='moli-about-card moli-about-skills wow fadeInUp'>
      <Label>技能</Label>
      <div className='moli-about-big'>开启创造力</div>
      <div className='moli-about-marquee'>
        {rows.map((row, r) => (
          <div key={r} className={`moli-about-marquee-row ${r ? 'is-reverse' : ''}`}>
            {/* 同一组排两遍，滚到一半时接上开头，看不出断开 */}
            {[...row, ...row].map((icon, i) => (
              <span
                key={i}
                className='moli-about-skill'
                style={{ background: icon.color }}
                title={icon.title}
                aria-hidden={i >= row.length}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={icon.img} alt={i < row.length ? icon.title : ''} loading='lazy' />
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}

/**
 * 访问统计：深色卡片，文章、分类、标签、建站天数，加上 vercount 的访问量、访客
 */
const StatsCard = ({ postCount, categoryOptions, tagOptions }) => {
  const createTime = siteConfig('HEO_SITE_CREATE_TIME', null, CONFIG)
  // 天数在浏览器里算，避免和服务器生成页面时的日期不一致
  const [days, setDays] = useState(null)
  useEffect(() => {
    const start = Date.parse(createTime)
    if (Number.isFinite(start)) {
      setDays(Math.max(1, Math.ceil((Date.now() - start) / 86400000)))
    }
  }, [createTime])
  const stats = [
    { name: '文章', value: postCount },
    { name: '分类', value: categoryOptions?.length },
    { name: '标签', value: tagOptions?.length },
    { name: '建站天数', value: days ?? '-' }
  ]
  return (
    <section className='moli-about-card moli-about-stats wow fadeInUp'>
      <Label>数据</Label>
      <div className='moli-about-big'>访问统计</div>
      <div className='moli-about-stat-grid'>
        {stats.map(s => (
          <div key={s.name}>
            <small>{s.name}</small>
            <b>{s.value ?? 0}</b>
          </div>
        ))}
        <div className='hidden busuanzi_container_site_pv'>
          <small>访问量</small>
          <b className='busuanzi_value_site_pv' />
        </div>
        <div className='hidden busuanzi_container_site_uv'>
          <small>访客</small>
          <b className='busuanzi_value_site_uv' />
        </div>
      </div>
    </section>
  )
}

/**
 * 个人资料：[{ label, value }]，比如生于、学校、专业、现在职业、所在城市、性格
 */
const ProfileCard = ({ items = [] }) => {
  if (items.length === 0) return null
  return (
    <section className='moli-about-card moli-about-profile wow fadeInUp'>
      {items.map(item => (
        <div key={item.label}>
          <Label>{item.label}</Label>
          <div className='moli-about-profile-value'>{item.value}</div>
        </div>
      ))}
    </section>
  )
}

/**
 * 座右铭：按逗号分两行，第一行浅一些
 */
const MottoCard = ({ text }) => {
  if (!text) return null
  const [first, ...rest] = text.split(/(?<=[，,])/)
  return (
    <section className='moli-about-card moli-about-motto wow fadeInUp'>
      <Label>座右铭</Label>
      <div className='moli-about-big'>
        <span className='is-light'>{first}</span>
        {rest.length > 0 && (
          <>
            <br />
            {rest.join('')}
          </>
        )}
      </div>
    </section>
  )
}

const SpecialtyCard = ({ lines = [] }) => {
  if (lines.length === 0) return null
  return (
    <section className='moli-about-card moli-about-specialty wow fadeInUp'>
      <Label>特长</Label>
      <div className='moli-about-big'>
        {lines.map(line => (
          <div key={line}>{line}</div>
        ))}
      </div>
    </section>
  )
}

/**
 * 爱好游戏 / 爱好番剧：Bangumi 上最近在玩（看）的几部，封面竖条拼在一起
 */
const BangumiCard = ({ typeId, label, wide }) => {
  const { user, items } = useBangumi()
  const group = groupBangumi(items).find(g => g.id === typeId)
  if (!user || !group) return null
  // 标题用最近在玩（看）的那部，下面的封面条从各个状态里按顺序取，最多 6 张
  const list = group.statuses.flatMap(s => s.items).filter(i => i.cover).slice(0, 6)
  return (
    <SmartLink href='/bangumi' className={`moli-about-card moli-about-media moli-about-posters wow fadeInUp ${wide ? 'is-wide' : ''}`}>
      <div className='moli-about-poster-strip' aria-hidden='true'>
        {list.map(item => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={item.id} src={item.cover} alt='' loading='lazy' referrerPolicy='no-referrer' />
        ))}
      </div>
      <div className='moli-about-media-text'>
        <Label>{label}</Label>
        <div className='moli-about-big'>{list[0]?.name}</div>
        <div className='moli-about-media-foot'>
          <span>
            {group.statuses[0].name} {group.statuses[0].items.length} 部 · 共 {group.count} 部
          </span>
          <span className='moli-about-go'>
            <i className='fas fa-arrow-right' /> 看看
          </span>
        </div>
      </div>
    </SmartLink>
  )
}

/**
 * 读另一个专属页面的数据（和首页说说条一样，等浏览器空闲时取 /_next/data/<id>/<语言>/<slug>.json）
 */
const usePageRows = slug => {
  const [rows, setRows] = useState(null)
  useEffect(() => {
    const { buildId, locale } = window.__NEXT_DATA__ || {}
    if (!buildId) return
    let cancelled = false
    const load = () =>
      fetch(`/_next/data/${buildId}/${locale ? `${locale}/` : ''}${slug}.json`)
        .then(res => (res.ok ? res.json() : null))
        .then(data => !cancelled && setRows(getPageCollection(data?.pageProps?.post)?.rows || []))
        .catch(() => {})
    const idle = window.requestIdleCallback || (fn => setTimeout(fn, 1200))
    idle(() => {
      load()
    })
    return () => {
      cancelled = true
    }
  }, [slug])
  return rows
}

/**
 * 我的图片集：从相册里随机挑一张当背景，点进相册
 */
const AlbumCard = () => {
  const rows = usePageRows('album')
  const [photo, setPhoto] = useState(null)
  useEffect(() => {
    const photos = (rows || []).flatMap(r => r.props['照片'] || [])
    if (photos.length) setPhoto(photos[Math.floor(Math.random() * photos.length)])
  }, [rows])
  if (rows && rows.length === 0) return null
  return (
    <SmartLink href='/album' className='moli-about-card moli-about-media moli-about-photo wow fadeInUp'>
      {photo && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className='moli-about-media-bg' src={thumbOf(photo, 1200)} alt='' loading='lazy' />
      )}
      <div className='moli-about-media-text'>
        <Label>我的图片集</Label>
        <div className='moli-about-big'>见证生活</div>
        <div className='moli-about-media-foot'>
          <span>{rows ? `${rows.reduce((n, r) => n + (r.props['照片'] || []).length, 0)} 张照片` : ''}</span>
          <span className='moli-about-go'>
            <i className='fas fa-arrow-right' /> 瞅一眼
          </span>
        </div>
      </div>
    </SmartLink>
  )
}

/**
 * 我的装备：装备页前三件的产品图，点进装备页
 */
const EquipmentCard = () => {
  const rows = usePageRows('equipment')
  if (rows && rows.length === 0) return null
  const items = (rows || []).filter(r => r.cover).slice(0, 3)
  return (
    <SmartLink href='/equipment' className='moli-about-card moli-about-gear wow fadeInUp'>
      <Label>关注偏好</Label>
      <div className='moli-about-big'>数码装备</div>
      <div className='moli-about-gear-items' aria-hidden='true'>
        {items.map(item => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={item.id} src={thumbOf(item.cover, 600)} alt='' loading='lazy' />
        ))}
      </div>
      <div className='moli-about-media-foot'>
        <span>{rows ? `共 ${rows.length} 件` : ''}</span>
        <span className='moli-about-go'>
          <i className='fas fa-arrow-right' /> 看看
        </span>
      </div>
    </SmartLink>
  )
}

export default AboutPage
