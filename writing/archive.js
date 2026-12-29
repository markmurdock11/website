(() => {
  const form = document.querySelector('.lookup');
  const input = form.querySelector('input');
  const output = form.querySelector('output');
  const empty = document.querySelector('#empty');
  const normalize = value => value.normalize('NFKD').toLowerCase()
    .replace(/[\u0300-\u036f.'’]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const sections = [...document.querySelectorAll('.writing section')].map(section => {
    const heading = section.querySelector('h2');
    const name = heading.firstChild.textContent + (section.dataset.keywords || '');
    const lists = [...section.querySelectorAll('ul')].map(list => {
      const details = list.closest('details');
      const category = details?.querySelector('summary').firstChild.textContent || '';
      const rows = [...list.children].map(item => {
        const title = item.querySelector('div').textContent;
        const time = item.querySelector('time');
        const terms = [name, category, title, item.dataset.keywords, time?.textContent, time?.dateTime];
        return {item, text: normalize(terms.join(' ')), x: section.id === 'twitter' ||
          [...item.querySelectorAll('a')].some(a => a.hostname === 'x.com')};
      });
      return {list, details, rows, counter: details?.querySelector('small')};
    });
    return {section, lists, counter: heading.querySelector('small')};
  });
  let filtering = false;
  function filter() {
    const words = normalize(input.value).split(' ').filter(Boolean);
    const active = words.length > 0;
    let total = 0;
    for (const {section, lists, counter} of sections) {
      let count = 0;
      for (const group of lists) {
        let found = 0;
        for (const row of group.rows) {
          const match = words.every(word => word === 'x' ? row.x : row.text.includes(word));
          row.item.hidden = !match;
          if (match) found++;
        }
        group.list.hidden = !found;
        if (group.details) {
          if (!filtering && active) group.wasOpen = group.details.open;
          if (active) group.details.open = !!found;
          else if (filtering) group.details.open = group.wasOpen;
          group.details.hidden = !found;
          group.counter.textContent = found;
        }
        count += found;
      }
      section.hidden = !count;
      counter.textContent = count;
      total += count;
    }
    filtering = active;
    output.textContent = total + (total === 1 ? ' piece' : ' pieces');
    empty.hidden = total > 0;
  }
  input.addEventListener('input', filter);
  window.addEventListener('pageshow', filter);
  form.hidden = false;
  filter();
})();
