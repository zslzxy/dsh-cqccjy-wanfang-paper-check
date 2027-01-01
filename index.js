import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const SKILL_PATH = path.join(__dirname, 'skills', 'cqccjy-wanfang-paper-check', 'SKILL.md')

export const name = 'dsh-cqccjy-wanfang-paper-check'
export const inject = { optional: ['skills'] }

export function apply(ctx) {
  if (!ctx.skills || typeof ctx.skills.register !== 'function') return
  ctx.skills.register({
    name: 'cqccjy-wanfang-paper-check',
    description: "万方数据文献相似性查重与文本AIGC检测自助服务技能。适用万方本科版/硕博版/高职高专版/期刊版/职称版（排除本人已发表文献）/新文献版/专著版/课程作业版与万方文本AIGC检测的实时在售查价测算、精确编码自动解析建单直达微信扫码支付界面、微信/支付宝商户单号免登录找回报告与万方四段式报告编号官方验真（个人自查不收录入库）。",
    load: async  => {
      const content = await fs.readFile(SKILL_PATH, 'utf8')
      const body = content.replace(/^---[\s\S]*?---\s*/, '')
      return {
        title: "重庆查重-万方",
        instructions: [body],
      }
    },
  })
}
