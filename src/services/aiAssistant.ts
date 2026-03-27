import * as http from 'http';
import * as https from 'https';

import { ExtensionSettings } from '../config/settings';
import { ExplanationStyle } from '../utils/explanationFormatter';

type AiTaskType = 'analyze' | 'explain';

export interface AiTaskInput {
  task: AiTaskType;
  languageId: string;
  selectedText: string;
  style: ExplanationStyle;
}

interface ChatMessage {
  role: 'system' | 'user';
  content: string;
}

interface ChatCompletionsResponse {
  choices?: Array<{
    message?: {
      content?: string;
    };
  }>;
  error?: {
    message?: string;
  };
}

function getApiKey(settings: ExtensionSettings): string {
  return settings.ai.apiKey || process.env.OPENAI_API_KEY || '';
}

function buildTaskGuidance(task: AiTaskType, style: ExplanationStyle): string {
  if (task === 'analyze') {
    return [
      'Task: Analyze code quality and possible errors.',
      'Output format:',
      '- ## Summary',
      '- ## Findings',
      '- ## Suggested Fixes',
      '- ## Risk Level',
      'Be concrete and mention likely bugs and why they matter.'
    ].join('\n');
  }

  const detailLevel = style === 'detailed' ? 'high detail' : 'concise';
  return [
    `Task: Explain selected code in ${detailLevel} style.`,
    'Output format:',
    '- ## What it does',
    '- ## Potential issues',
    '- ## Suggested improvements',
    '- ## Next steps'
  ].join('\n');
}

export function buildAiMessages(input: AiTaskInput): ChatMessage[] {
  return [
    {
      role: 'system',
      content:
        'You are a senior software engineer helping in VS Code. Return only markdown. Avoid fluff and be specific.'
    },
    {
      role: 'user',
      content: [
        buildTaskGuidance(input.task, input.style),
        '',
        `Language: ${input.languageId}`,
        '',
        'Code:',
        `\`\`\`${input.languageId}`,
        input.selectedText,
        '```'
      ].join('\n')
    }
  ];
}

function requestJson(url: URL, body: string, apiKey: string): Promise<{ statusCode: number; body: string }> {
  const transport = url.protocol === 'http:' ? http : https;

  return new Promise((resolve, reject) => {
    const req = transport.request(
      {
        method: 'POST',
        hostname: url.hostname,
        port: url.port || undefined,
        path: `${url.pathname}${url.search}`,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
          'Content-Length': Buffer.byteLength(body)
        }
      },
      (res) => {
        const chunks: Buffer[] = [];
        res.on('data', (chunk) => chunks.push(Buffer.from(chunk)));
        res.on('end', () => {
          resolve({
            statusCode: res.statusCode ?? 500,
            body: Buffer.concat(chunks).toString('utf8')
          });
        });
      }
    );

    req.on('error', reject);
    req.write(body);
    req.end();
  });
}

function getCompletionsEndpoint(baseUrl: string): URL {
  const normalized = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  return new URL('chat/completions', normalized);
}

export function canUseAi(settings: ExtensionSettings): boolean {
  return settings.ai.enabled && Boolean(getApiKey(settings));
}

export async function generateAiReport(input: AiTaskInput, settings: ExtensionSettings): Promise<string> {
  const apiKey = getApiKey(settings);
  if (!apiKey) {
    throw new Error('No API key found. Set codeHelperAgent.ai.apiKey or OPENAI_API_KEY.');
  }

  const endpoint = getCompletionsEndpoint(settings.ai.baseUrl);
  const payload = JSON.stringify({
    model: settings.ai.model,
    temperature: settings.ai.temperature,
    messages: buildAiMessages(input)
  });

  const response = await requestJson(endpoint, payload, apiKey);
  let parsed: ChatCompletionsResponse;

  try {
    parsed = JSON.parse(response.body) as ChatCompletionsResponse;
  } catch {
    throw new Error(`AI response was not valid JSON (status ${response.statusCode}).`);
  }

  if (response.statusCode >= 400) {
    const message = parsed.error?.message || `AI request failed with status ${response.statusCode}.`;
    throw new Error(message);
  }

  const content = parsed.choices?.[0]?.message?.content?.trim();
  if (!content) {
    throw new Error('AI response was empty.');
  }

  return content;
}
