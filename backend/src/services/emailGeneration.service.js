import { OpenAI } from 'openai';
import 'dotenv/config';
import {
  SALES_EMAIL_PROMPT,
  FOLLOW_UP_EMAIL_PROMPT,
  EMAIL_CLASSIFIER_PROMPT
} from '../constants/prompt.js';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

export async function classifyPrompt(userPrompt) {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: EMAIL_CLASSIFIER_PROMPT
        },
        {
          role: 'user',
          content: userPrompt
        }
      ],
      max_tokens: 5,
      temperature: 0.3
    });

    const classification = response.choices[0].message.content
      .trim()
      .toLowerCase();
    return classification === 'sales' ? 'sales' : 'followup';
  } catch (error) {
    console.error('Error during classification:', error.message);
    if (
      userPrompt.toLowerCase().includes('follow up') ||
      userPrompt.toLowerCase().includes('checking in')
    ) {
      return 'followup';
    }
    return 'sales';
  }
}

export async function generateEmail(prompt, assistantType) {
  try {
    if (
      !process.env.OPENAI_API_KEY ||
      process.env.OPENAI_API_KEY === 'dummy-key-for-testing'
    ) {
      return {
        subject: `${assistantType === 'sales' ? 'Sales:' : 'Follow-up:'} ${prompt.substring(0, 50)}...`,
        body: `Dear Recipient,\n\nThis is a ${assistantType} email generated from: "${prompt}"\n\nBest regards,\nYour AI Assistant`
      };
    }

    const model = assistantType === 'sales' ? 'gpt-5' : 'gpt-4o-mini';
    const response = await openai.chat.completions.create({
      model,
      messages: [
        {
          role: 'system',
          content:
            assistantType === 'sales'
              ? SALES_EMAIL_PROMPT
              : FOLLOW_UP_EMAIL_PROMPT
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: 50,
      temperature: 0.7
    });

    const generatedText = response.choices[0].message.content.trim();
    const lines = generatedText.split('\n');

    return {
      subject: lines[0].replace(/^Subject:\s*/i, '').trim(),
      body: lines.slice(1).join('\n').trim()
    };
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('OpenAI API Error:', error.message);
    // eslint-disable-next-line no-console
    console.log('Falling back to mock email generation...');

    return {
      subject: `${assistantType === 'sales' ? 'Sales:' : 'Follow-up:'} ${prompt.substring(0, 50)}...`,
      body: `Dear Recipient,\n\nThis is a ${assistantType} email generated from: "${prompt}"\n\nBest regards,\nYour AI Assistant`
    };
  }
}
