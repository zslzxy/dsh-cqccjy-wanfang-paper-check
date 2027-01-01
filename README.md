# dsh-cqccjy-wanfang-paper-check

**重庆查重检测综合平台** · 万方数据论文查重与文本 AIGC 检测 **DeepSeek Harness** 插件（`dsh.bundle` + Streamable HTTP MCP + Skill）。

- **主站与备案**：[https://wanfang.cqccjy.cn](https://wanfang.cqccjy.cn)（`渝ICP备2026004953号-1`）
- **运营主体**：两江新区查重教育咨询服务中心
- **远程 MCP 地址**：`https://wanfang.cqccjy.cn/api/mcp/wanfang`（Streamable HTTP，免鉴权）
- **隐私政策**：[https://vpcs.cqccjy.cn/privacy](https://vpcs.cqccjy.cn/privacy)

## 能力范围

- 覆盖万方论文查重（本科/硕博/高职高专/期刊/职称去除本人已发表/新文献/专著/课程作业版）与文本 AIGC 检测
- 实时查询在售版本与单价（无写死静态价格）
- 支持本地文档通过一次性 HMAC 签名 `upload_url` 直传解析建单（严禁 Base64 编码）
- 生成微信扫码支付直达链接、商户单号免登录找回报告与万方四段编号官网验真（`truth.wanfangdata.com.cn`）
- 个人自查不收录入库

## 安装方式

### 1. 通过 GitHub 直接安装（DeepSeek Harness）

```bash
dsh plugin --profile web add https://github.com/zslzxy/dsh-cqccjy-wanfang-paper-check.git
```

### 2. 下载 Releases 成品包安装

前往 [Releases](https://github.com/zslzxy/dsh-cqccjy-wanfang-paper-check/releases) 下载：

- `dsh-cqccjy-wanfang-paper-check-1.0.0.tgz`：`dsh plugin --profile web add ./dsh-cqccjy-wanfang-paper-check-1.0.0.tgz`
- `cqccjy-wanfang-paper-check-dsh-skill-v1.0.0.zip`：解压至 `.dsh/skills/` 或 `.agents/skills/` 使用

### 3. 通过自定义插件市场源一键订阅

在 DeepSeek Harness `Plugins → Discover → Index sources` 添加：

```text
https://zslzxy.github.io/cqccjy-paper-check-dsh-marketplace/index.json
```

## License

MIT
