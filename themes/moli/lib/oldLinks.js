/**
 * 旧博客（Firefly）的地址：blog.moli721.xyz 换成现在的博客后，旧博客搬到 firefly.moli721.xyz。
 * 旧文章 /posts/<slug>/ 按标题对应到新文章；对应不上的（Firefly 自带的示例文章）跳回旧博客原地址。
 */
export const OLD_BLOG = 'https://firefly.moli721.xyz'

const OLD_POSTS = {
  '从零开始在cloudflare上部署cookie共享与影视站实战指南': 'article/cloudflare-cookie-share-movie-site',
  '使用zerotier让手机连接上电脑酒馆': 'article/zerotier-sillytavern-mobile',
  '博客分类哲学': 'article/blog-taxonomy-philosophy',
  '博客填坑记放弃-git-submodule拥抱正确的上游同步姿势': 'article/git-submodule-upstream-sync',
  '如何在clash中手动添加规则以直连特定网站': 'article/clash-direct-rules',
  '宝塔面板docker应用配置': 'article/baota-docker-apps',
  '安知鱼主题-hexo-博客搭建与-vercel-部署全攻略': 'article/hexo-anzhiyu-vercel',
  '我的工具配置与踩坑记录': 'article/my-tools-pitfalls',
  '白嫖党福音clawcloud免费部署alist全攻略': 'article/clawcloud-alist',
  '白嫖攻略如何免费获取pikpak会员资格': 'article/pikpak-free-membership',
  '简单搭建-个人自用和公益站点-1': 'article/cursor-api-proxy-fix',
  '简单搭建-个人自用和公益站点': 'article/one-api-personal-proxy-site',
  '自建cloudflare临时邮箱教程': 'article/cloudflare-temp-email',
  '零成本api部署huggingfacespaces新手完全指南': 'article/huggingface-spaces-api',
  '酒馆基本知识了解': 'article/sillytavern-basics',
  'alist安装教程': 'article/alist-install',
  'alistwebdav实现数据同步': 'article/alist-webdav-sync',
  'cherrystudio导出话题至notion': 'article/cherrystudio-export-to-notion',
  'clash配置文件详解从订阅节点到转发youtube流量': 'article/clash-config-explained',
  'cloudflare服务完整迁移指南从uskg到xyz的实战经验': 'article/cloudflare-migration-uskg-to-xyz',
  'cloudflarer2picgo免费图床教程': 'article/cloudflare-r2-picgo-image-hosting',
  'copilot学生包白嫖教程': 'article/copilot-student-pack',
  'cursorpro自动化工具使用心得': 'article/cursor-pro-automation',
  'deepseek-v3cot思维链rag知识库': 'article/deepseek-v3-cot-rag',
  'docker踩坑日记': 'article/docker-pitfalls',
  'firefly博客部署指南': 'article/firefly-blog-deploy',
  'fuwarivercel博客搭建教程': 'article/fuwari-vercel-blog',
  'nonebot2qq机器人搭建教程-linux篇': 'article/nonebot2-qq-bot-linux',
  'nonebot2qq机器人搭建教程-linux篇1': 'article/nonebot2-plugin-pitfalls',
  'nonebot2qq机器人搭建教程': 'article/nonebot2-qq-bot',
  'nonebot2qq机器人搭建教程2插件开发实战': 'article/nonebot2-plugin-development',
  'ohmyposhclink终端美化教程': 'article/ohmyposh-clink-terminal',
  'spaceship域名购买与cloudflare托管完全指南': 'article/spaceship-domain-cloudflare',
  'starshipclink的安装及使用': 'article/starship-clink',
}

const OLD_SECTIONS = {
  categories: '/category',
  tags: '/tag',
  gallery: '/album',
  anime: '/bangumi'
}

/**
 * 旧地址要跳到哪里；不是旧博客的地址时返回 null
 */
export const oldLinkTarget = pathname => {
  let path = pathname
  try {
    path = decodeURIComponent(pathname)
  } catch {}
  const [head, ...rest] = path.replace(/^\/+|\/+$/g, '').split('/')
  if (head === 'posts' && rest.length > 0) {
    const slug = rest.join('/')
    return OLD_POSTS[slug.toLowerCase()]
      ? `/${OLD_POSTS[slug.toLowerCase()]}`
      : `${OLD_BLOG}/posts/${rest.map(encodeURIComponent).join('/')}/`
  }
  return rest.length === 0 ? OLD_SECTIONS[head] || null : null
}
