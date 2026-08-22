import { ChatOpenAI } from '@langchain/openai'
import dotenv from 'dotenv'
import { createAgent } from 'langchain'

dotenv.config({ path: new URL('../.env.local', import.meta.url) })

const model = new ChatOpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY,
  model: process.env.DEEPSEEK_MODEL ?? 'deepseek-chat',
  configuration: {
    baseURL: process.env.DEEPSEEK_BASE_URL ?? 'https://api.deepseek.com/v1',
  },
})

const agent = createAgent({
  model,
  tools: [],
  systemPrompt: '你是一名面向前端开发者的助手，回答要自然、简短。',
})

const inputMessage = {
  role: 'user' as const,
  content: '请用一句话说明当前是 Agent 流式调用验证。',
}

const stream = await agent.stream(
  {
    messages: [inputMessage],
  },
  {
    streamMode: 'messages',
  },
)

process.stdout.write('agent stream result:\n')

for await (const [messageChunk] of stream) {
  if (messageChunk.content) {
    process.stdout.write(messageChunk.text)
  }
}

process.stdout.write('\n')
