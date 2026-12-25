'use strict';
// Always use the fixed owner-controlled destination. No query strings or hashes are forwarded.
const link = document.querySelector('main a');
if (link && link.href === 'https://nrko-p4p-studio.solidpopcorn5.chatgpt.site/' && location.protocol === 'https:') {
  location.replace(link.href);
}
