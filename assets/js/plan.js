// Free plan: choices on the home page and the free plans page
(function () {
  // Vishal's WhatsApp number with country code, digits only, e.g. '919812345678'.
  // While empty, WhatsApp asks the visitor to choose a chat.
  const WHATSAPP = '';

  const KEYS = ['goal', 'level', 'days', 'food'];
  const OPTIONS = {
    goal: ['Fat loss', 'Muscle', 'Fitness'],
    level: ['Beginner', 'Mid', 'Advanced'],
    days: ['3', '4', '5+'],
    food: ['Veg', 'Egg', 'Non-veg'],
  };
  // sample preview text
  const DAYS = {
    3: ['Full body A', 'Full body B', 'Full body C'],
    4: ['Upper body A', 'Lower body A', 'Upper body B', 'Lower body B'],
    '5+': ['Push', 'Pull', 'Legs', 'Upper body', 'Lower body'],
  };
  const EXTRA = { 'Fat loss': 'Daily steps target', Muscle: 'Weekly strength target', Fitness: 'Cardio and mobility' };

  // home page: send the chosen answers along to the free plans page
  document.querySelectorAll('[data-plan-picker]').forEach((picker) => {
    const link = picker.parentElement.querySelector('a[href^="free-plans.html"]');
    const update = () => {
      const q = new URLSearchParams();
      picker.querySelectorAll('select').forEach((s) => q.set(s.dataset.plan, s.value));
      link.href = 'free-plans.html?' + q;
    };
    picker.addEventListener('change', update);
    update();
  });

  // free plans page
  const params = new URLSearchParams(location.search);
  document.querySelectorAll('.layout-desktop, .layout-mobile').forEach((root) => {
    const groups = [...root.querySelectorAll('button.btn')]
      .map((b) => b.parentElement)
      .filter((g, i, all) => all.indexOf(g) === i && g.querySelectorAll(':scope > button.btn').length > 1);
    if (groups.length < 5) return;

    const answers = {};
    const sections = [...root.querySelectorAll('section')];
    const preview = sections.find((s) => s.querySelector('h3') && s.textContent.includes('Your match'));
    const title = preview.querySelector('h2');
    const [workout, diet] = [...preview.querySelectorAll('h3')].map((h) => h.parentElement);
    const rowTemplate = workout.querySelector('div').cloneNode(true);
    const meals = [...diet.querySelectorAll(':scope > div p')];
    const mealNames = meals.map((p) => p.textContent);
    const send = [...root.querySelectorAll('button.btn')].find((b) => b.textContent.includes('Send'));
    const [name, phone] = send.parentElement.querySelectorAll('input');

    const message = document.createElement('p');
    message.setAttribute('role', 'status');
    message.style.cssText = 'margin:0;font:600 15px/1.6 "Inter Tight",sans-serif';
    send.after(message);

    const select = (group, key, button) => {
      answers[key] = button.textContent.trim();
      group.querySelectorAll('button').forEach((b) => {
        const on = b === button;
        b.classList.toggle('f', on);
        b.classList.toggle('o', !on);
        b.setAttribute('aria-pressed', on);
        b.style.background = on ? '#FE9B09' : 'transparent';
        b.style.borderColor = on ? '#FE9B09' : '#0B0B0B';
        b.style.color = on ? '#000' : '#0B0B0B';
      });
    };

    const render = () => {
      title.replaceChildren(answers.goal, document.createElement('br'), answers.level + ' · ' + answers.food);
      workout.querySelectorAll(':scope > div').forEach((row) => row.remove());
      [...DAYS[answers.days].map((d, i) => 'Day ' + (i + 1) + ': ' + d), EXTRA[answers.goal]].forEach((text) => {
        const row = rowTemplate.cloneNode(true);
        row.querySelector('p').textContent = text;
        workout.append(row);
      });
      meals.forEach((p, i) => { p.textContent = mealNames[i] + ' (' + answers.food.toLowerCase() + ')'; });

      const injured = answers.injury === 'Yes';
      preview.style.display = injured ? 'none' : '';
      send.textContent = injured ? 'Ask for a consultation on WhatsApp' : 'Send my plan on WhatsApp';
      message.textContent = injured ? 'Because of your injury or condition, we check it with you before giving a plan.' : '';
    };

    groups.slice(0, 5).forEach((group, i) => {
      const key = KEYS[i] || 'injury';
      const buttons = [...group.querySelectorAll('button')];
      const wanted = buttons.find((b) => OPTIONS[key] && b.textContent.trim() === params.get(key));
      select(group, key, wanted || buttons[0]);
      group.addEventListener('click', (e) => {
        const button = e.target.closest('button');
        if (!button) return;
        select(group, key, button);
        render();
      });
    });
    render();

    send.addEventListener('click', () => {
      const digits = phone.value.replace(/\D/g, '');
      if (!name.value.trim()) { message.textContent = 'Please enter your name.'; name.focus(); return; }
      if (digits.length < 10) { message.textContent = 'Please enter a WhatsApp number with at least 10 digits.'; phone.focus(); return; }
      const text = [
        answers.injury === 'Yes' ? 'Hi, I would like a consultation.' : 'Hi, I would like my free plan.',
        'Name: ' + name.value.trim(),
        'WhatsApp: ' + phone.value.trim(),
        'Goal: ' + answers.goal,
        'Level: ' + answers.level,
        'Days a week: ' + answers.days,
        'Food: ' + answers.food,
        'Injury or medical condition: ' + answers.injury,
      ].join('\n');
      message.textContent = 'Opening WhatsApp. Press send there to finish.';
      window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
    });
  });
})();
