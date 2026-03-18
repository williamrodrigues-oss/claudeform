/**
 * Sends form answers to a configured webhook endpoint.
 *
 * Payload structure:
 * {
 *   timestamp: ISO string,
 *   answers: { stepId: value, ... },
 *   utms: { utm_source, utm_medium, utm_campaign, utm_content, utm_term },
 *   metadata: { userAgent, referrer }
 * }
 */
export async function sendToWebhook(webhookUrl, answers, utms) {
  if (!webhookUrl || webhookUrl.includes('your-unique-id')) {
    console.warn('[ClaudeForm] Webhook URL not configured. Set webhookUrl in formConfig.js')
    return { success: true, simulated: true }
  }

  const payload = {
    timestamp: new Date().toISOString(),
    answers,
    utms,
    metadata: {
      userAgent: navigator.userAgent,
      referrer: document.referrer || null,
      url: window.location.href,
    },
  }

  const response = await fetch(webhookUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    throw new Error(`Webhook error: ${response.status} ${response.statusText}`)
  }

  return { success: true }
}
