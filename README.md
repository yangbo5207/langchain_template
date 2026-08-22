# LangChain Template

这是《架构思维下的 AI 编程实践》中“第一次调用”的独立 TypeScript 案例，使用 LangChain 连接 DeepSeek 的 OpenAI 兼容接口。

## 开始使用

```bash
git clone https://github.com/yangbo5207/langchain_template.git
cd langchain_template
corepack enable
yarn install
cp .env.example .env.local
```

打开 `.env.local`，将 `DEEPSEEK_API_KEY` 替换为你自己的密钥。

## 运行案例

```bash
# 完整返回
yarn first-call

# 模型流式返回
yarn first-stream

# Agent 流式返回
yarn first-agent
```

## 类型检查

```bash
yarn typecheck
```
