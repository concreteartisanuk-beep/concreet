// Nancy — Concreet's AI assistant (Vapi web widget, voice + chat).
// Loaded sitewide via assets/analytics.js, which every public page includes
// exactly once. The public key is designed to be exposed in website code;
// never put a Vapi private key here.
(function () {
  'use strict';

  if (window.__concreetNancyLoaded) return;
  window.__concreetNancyLoaded = true;

  function init() {
    if (document.querySelector('vapi-widget')) return;

    // Keep Nancy below the basket drawer (z-index 998/999) and cookie
    // banner, so she never covers checkout or consent controls.
    var style = document.createElement('style');
    style.textContent = 'vapi-widget{position:relative;z-index:997}';
    document.head.appendChild(style);

    var widget = document.createElement('vapi-widget');
    var attrs = {
      'public-key': '0ebf67d6-4eca-4d1a-ab96-b7158677fc9a',
      'assistant-id': '656b3c0c-e7da-4b55-8274-c833fa5da545',
      'mode': 'hybrid',
      'theme': 'dark',
      'position': 'bottom-right',
      'size': 'compact',
      'radius': 'large',
      'border-radius': 'large',
      'base-color': '#141414',
      'base-bg-color': '#141414',
      'accent-color': '#c5a975',
      'color-accent': '#c5a975',
      'button-base-color': '#c5a975',
      'button-accent-color': '#0d0d0d',
      'cta-button-color': '#c5a975',
      'cta-button-text-color': '#0d0d0d',
      'title': 'Nancy — Concreet assistant',
      'main-label': 'Nancy — Concreet assistant',
      'cta-title': 'Chat with Nancy',
      'cta-subtitle': 'Voice or text',
      'start-button-text': 'Talk to Nancy',
      'end-button-text': 'End call',
      'chat-first-message': "Hi, I'm Nancy, Concreet's AI assistant. Ask me about our pieces, sizes, delivery or bespoke orders — by text, or tap to talk.",
      'chat-placeholder': 'Ask Nancy a question…',
      'hybrid-empty-message': 'Chat by text, or start a voice call with Nancy.',
      'voice-show-transcript': 'true',
      'consent-required': 'true',
      'consent-title': 'Before you chat with Nancy',
      'consent-content': 'Nancy is an AI assistant provided by Vapi. If you chat by text, your messages are processed by Vapi to generate replies. Your microphone is only used if you choose a voice call and allow access in your browser; voice audio and transcripts are processed by Vapi. Please do not share payment details or other sensitive information. See our privacy page at concreet.co.uk/privacy for more detail.'
    };
    Object.keys(attrs).forEach(function (name) {
      widget.setAttribute(name, attrs[name]);
    });
    document.body.appendChild(widget);

    var script = document.createElement('script');
    script.src = 'https://unpkg.com/@vapi-ai/client-sdk-react/dist/embed/widget.umd.js';
    script.async = true;
    document.head.appendChild(script);
  }

  if (document.body) init();
  else document.addEventListener('DOMContentLoaded', init);
})();
