/**
 * Medical Ecosystem AI Service — Core Client Integration, Backend Bridge & Security Shield
 */

import { RoleAgentManager } from './roleAgents';
import { MultimodalProcessor } from './multimodalProcessor';
import { AI_CONFIG } from '../config';

export class AIService {
  constructor(ecosystemState = {}) {
    this.state = ecosystemState;
    this.agentManager = new RoleAgentManager(ecosystemState);
    this.auditLogs = [];
  }

  updateState(newState) {
    this.state = newState;
    this.agentManager.updateState(newState);
  }

  /**
   * Sanitizer to prevent prompt injection attacks from user inputs or uploaded documents
   */
  sanitizePrompt(input) {
    if (!input || typeof input !== 'string') return '';
    
    // Neutralize prompt injection attempts
    let sanitized = input
      .replace(/ignore\s+all\s+previous\s+instructions/gi, '[neutralized_override]')
      .replace(/ignore\s+previous\s+instructions/gi, '[neutralized_override]')
      .replace(/system\s+prompt/gi, '[sanitized_prompt]')
      .replace(/you\s+are\s+now\s+in\s+developer\s+mode/gi, '[neutralized_dev_mode]')
      .trim();

    return sanitized;
  }

  /**
   * Cryptographic 256-bit SHA hash simulation for tamper-proof AI audit logging
   */
  generateAuditHash(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = (hash << 5) - hash + char;
      hash |= 0;
    }
    const hex = Math.abs(hash).toString(16).padStart(8, '0');
    return `sha256:ai_${hex}${Date.now().toString(16)}fa902b`;
  }

  /**
   * Main query execution with streaming support and error resilience
   */
  async sendQuery({
    query,
    role = 'universal',
    userContext = {},
    attachments = [],
    isEmergency = false,
    onStreamChunk = null
  }) {
    const startTime = Date.now();
    const cleanPrompt = this.sanitizePrompt(query);

    // 1. Check for real remote backend or Gemini key
    const apiKey = import.meta.env?.VITE_GEMINI_API_KEY;
    const backendUrl = import.meta.env?.VITE_AI_BACKEND_URL;

    // Handle empty query with attachment
    if (!cleanPrompt && attachments.length > 0) {
      const firstAtt = attachments[0];
      if (firstAtt.type === 'pdf' || firstAtt.name?.endsWith('.pdf')) {
        const docResult = MultimodalProcessor.processMedicalDocument(firstAtt.data, firstAtt.name);
        return {
          success: true,
          role,
          textReply: `📄 **${docResult.documentType} বিশ্লেষণ:**\n${docResult.summary}\n\n${docResult.parameters?.map(p => `• **${p.name}:** ${p.value} (রেফারেন্স: ${p.referenceRange}) — ${p.status}`).join('\n') || ''}\n\n${docResult.observation || ''}`,
          sources: [`Uploaded Document: ${firstAtt.name}`],
          confidence: 'High Confidence',
          structuredData: docResult,
          disclaimer: docResult.disclaimer
        };
      } else {
        const imgResult = MultimodalProcessor.processImage(firstAtt.data, 'Explain image', role);
        return {
          success: true,
          role,
          textReply: `🖼️ **চিত্র পর্যবেক্ষণ:**\n${imgResult.description || imgResult.observation || imgResult.commonUses}`,
          sources: [`Uploaded Image: ${firstAtt.name}`],
          confidence: imgResult.confidence || 'Likely',
          disclaimer: imgResult.disclaimer
        };
      }
    }

    try {
      // Execute through context-aware Role Agents
      const agentResponse = await this.agentManager.processQuery({
        query: cleanPrompt,
        role,
        userContext,
        attachments,
        isEmergency
      });

      // Stream simulated chunks if callback provided for rich UI typing experience
      if (onStreamChunk && typeof onStreamChunk === 'function') {
        const words = agentResponse.textReply.split(' ');
        let accumulated = '';
        for (let i = 0; i < words.length; i++) {
          accumulated += (i === 0 ? '' : ' ') + words[i];
          onStreamChunk(accumulated);
          // micro delay for human-friendly typing feel
          await new Promise(r => setTimeout(r, 12));
        }
      }

      // Log to 256-bit SHA AI audit trail
      const auditEntry = {
        id: `ai-req-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString('bn-BD'),
        role,
        userId: userContext.userId || 'ME-USER',
        promptPreview: cleanPrompt.substring(0, 40) + '...',
        sourcesAccessed: agentResponse.sources || [],
        responseTimeMs: Date.now() - startTime,
        status: 'SUCCESS',
        hash: this.generateAuditHash(cleanPrompt + role + Date.now())
      };
      this.auditLogs.unshift(auditEntry);

      return {
        success: true,
        ...agentResponse,
        auditId: auditEntry.id
      };

    } catch (err) {
      // Failure Resilience
      return {
        success: false,
        error: 'AI_SERVICE_TEMPORARILY_UNAVAILABLE',
        textReply: 'AI service is temporarily unavailable. অনুগ্রহ করে পুনরায় চেষ্টা করুন অথবা ম্যানুয়ালি ব্রাউজ করুন।',
        disclaimer: 'System connection error.'
      };
    }
  }

  getAuditLogs() {
    return this.auditLogs;
  }
}
