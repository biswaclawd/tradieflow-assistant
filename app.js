const baseActions = [
  {
    icon: '1',
    title: 'Classify request',
    detail: 'Hot water job, same-day priority, price-sensitive customer.'
  },
  {
    icon: '2',
    title: 'Prepare quote',
    detail: 'Call-out plus first hour, with parts approval before repair.'
  },
  {
    icon: '3',
    title: 'Queue follow-up',
    detail: 'If no reply in 2 hours, send a polite booking reminder.'
  }
];

const pipelineItems = [
  { customer: 'Maya Chen', detail: 'Hot water repair quote ready', stage: 'Quote', type: 'win' },
  { customer: 'Oliver Brown', detail: 'Ceiling fan install waiting approval', stage: 'Follow-up', type: '' },
  { customer: 'Asha Patel', detail: 'Blocked drain invoice sent yesterday', stage: 'Payment', type: '' },
  { customer: 'Northside Cafe', detail: 'Switchboard job overdue by 9 days', stage: 'Risk', type: 'risk' }
];

const payments = [
  { customer: 'Northside Cafe', amount: '$1,420', note: 'Invoice #1048, 9 days overdue' },
  { customer: 'Ben Wilson', amount: '$760', note: 'Invoice #1051, due today' },
  { customer: 'Asha Patel', amount: '$385', note: 'Awaiting bank transfer' }
];

const quoteMap = {
  'Hot water repair': {
    amount: '$385 call-out + labour',
    body: 'Includes diagnosis, first 60 minutes on site, and a clear repair estimate before parts are ordered.',
    message: 'Hi {name}, thanks for the details. I can attend today after 4pm in {suburb}. The call-out and first hour is $385 incl. GST. If parts are needed, I’ll confirm the price before going ahead. Would you like me to lock in 4:30pm?'
  },
  'Ceiling fan install': {
    amount: '$295 standard install',
    body: 'Covers one fan replacement where wiring and ceiling support are already suitable.',
    message: 'Hi {name}, I can help with the ceiling fan install in {suburb}. Standard replacement is $295 incl. GST, assuming existing wiring and support are suitable. Want me to hold the next available slot?'
  },
  'Blocked drain': {
    amount: '$420 first visit',
    body: 'Includes attendance, inspection, and first clearing attempt. Camera inspection can be quoted on site.',
    message: 'Hi {name}, for the blocked drain in {suburb}, the first visit is $420 incl. GST. That includes attendance, inspection, and the first clearing attempt. Should I book you for the earliest available time?'
  },
  'Switchboard safety check': {
    amount: '$330 safety check',
    body: 'Includes visual inspection, safety test, and written recommendations for urgent defects.',
    message: 'Hi {name}, I can complete a switchboard safety check in {suburb} for $330 incl. GST. I’ll provide notes on any urgent defects before quoting further work. Would you like to book it in?'
  }
};

const els = {
  actionList: document.querySelector('#actionList'),
  pipeline: document.querySelector('#pipeline'),
  payments: document.querySelector('#payments'),
  runAssistant: document.querySelector('#runAssistant'),
  resetDemo: document.querySelector('#resetDemo'),
  assistantState: document.querySelector('#assistantState'),
  quoteBox: document.querySelector('#quoteBox'),
  messageDraft: document.querySelector('#messageDraft'),
  copyDraft: document.querySelector('#copyDraft'),
  customerName: document.querySelector('#customerName'),
  jobType: document.querySelector('#jobType'),
  suburb: document.querySelector('#suburb'),
  metricQuoteValue: document.querySelector('#metricQuoteValue'),
  metricOverdue: document.querySelector('#metricOverdue'),
  metricFollowups: document.querySelector('#metricFollowups'),
  metricTime: document.querySelector('#metricTime')
};

function renderActions(items = baseActions) {
  els.actionList.innerHTML = items.map(item => `
    <article class="action-card">
      <span class="action-icon">${item.icon}</span>
      <div>
        <strong>${item.title}</strong>
        <span>${item.detail}</span>
      </div>
    </article>
  `).join('');
}

function renderPipeline(items = pipelineItems) {
  els.pipeline.innerHTML = items.map(item => `
    <article class="pipeline-item">
      <div>
        <strong>${item.customer}</strong>
        <span>${item.detail}</span>
      </div>
      <span class="stage ${item.type}">${item.stage}</span>
    </article>
  `).join('');
}

function renderPayments(items = payments) {
  els.payments.innerHTML = items.map((item, index) => `
    <article class="payment-row">
      <div>
        <strong>${item.customer} · ${item.amount}</strong>
        <span>${item.note}</span>
      </div>
      <button class="text-button" type="button" data-payment="${index}">Nudge</button>
    </article>
  `).join('');
}

function interpolate(template) {
  return template
    .replace('{name}', els.customerName.value.trim() || 'there')
    .replace('{suburb}', els.suburb.value.trim() || 'your area');
}

function updateQuote() {
  const selected = quoteMap[els.jobType.value] || quoteMap['Hot water repair'];
  els.quoteBox.innerHTML = `
    <div>
      <span>Suggested quote</span>
      <strong>${selected.amount}</strong>
    </div>
    <p>${selected.body}</p>
  `;
  els.messageDraft.textContent = interpolate(selected.message);
}

function runAssistant() {
  updateQuote();
  els.assistantState.textContent = 'Queued';
  els.assistantState.classList.add('ready');
  els.metricQuoteValue.textContent = '$9,325';
  els.metricOverdue.textContent = '$1,420';
  els.metricFollowups.textContent = '9';
  els.metricTime.textContent = '5.2h';

  renderActions([
    ...baseActions,
    {
      icon: '4',
      title: 'Draft payment nudge',
      detail: 'Northside Cafe gets a firm but friendly invoice reminder today.'
    }
  ]);

  renderPipeline([
    {
      customer: els.customerName.value.trim() || 'New customer',
      detail: `${els.jobType.value} quote prepared for ${els.suburb.value.trim() || 'local area'}`,
      stage: 'New',
      type: 'win'
    },
    ...pipelineItems
  ]);

  showToast('Assistant ran the quote, follow-up, and payment workflow.');
}

function resetDemo() {
  els.customerName.value = 'Maya Chen';
  els.jobType.value = 'Hot water repair';
  els.suburb.value = 'Hornsby';
  els.assistantState.textContent = 'Ready';
  els.metricQuoteValue.textContent = '$8,940';
  els.metricOverdue.textContent = '$2,180';
  els.metricFollowups.textContent = '7';
  els.metricTime.textContent = '4.5h';
  updateQuote();
  renderActions();
  renderPipeline();
  renderPayments();
  showToast('Demo reset.');
}

function showToast(message) {
  const oldToast = document.querySelector('.toast');
  if (oldToast) oldToast.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.append(toast);
  window.setTimeout(() => toast.remove(), 2600);
}

function copyDraft() {
  const text = els.messageDraft.textContent;
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(() => showToast('Draft copied.'));
    return;
  }
  showToast('Draft ready to copy.');
}

document.querySelectorAll('.nav-item').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    showToast(`${button.textContent} view selected for the demo.`);
  });
});

els.jobType.addEventListener('change', updateQuote);
els.customerName.addEventListener('input', updateQuote);
els.suburb.addEventListener('input', updateQuote);
els.runAssistant.addEventListener('click', runAssistant);
els.resetDemo.addEventListener('click', resetDemo);
els.copyDraft.addEventListener('click', copyDraft);
els.payments.addEventListener('click', event => {
  const button = event.target.closest('[data-payment]');
  if (!button) return;
  const payment = payments[Number(button.dataset.payment)];
  showToast(`Payment reminder queued for ${payment.customer}.`);
});

renderActions();
renderPipeline();
renderPayments();
updateQuote();
