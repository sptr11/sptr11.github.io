'use strict';
(() => {
  const figure = document.querySelector('.mekko');
  const el = selector => figure.querySelector(selector);
  const chart = el('.mosaic');
  const compact = window.matchMedia('(max-width: 760px)');
  const palette = ['#d83c22', '#1462cd', '#007d5b', '#8544ac'];
  // December 2026 snapshot from sptr11/vertical-ai-agents, one qualifying round per company.
  const roles = ["Assistant", "Workflow automation", "Shared system", "Operator or marketplace"];
  const eligible = [
    {"name": "HappyRobot", "industry": "Freight & logistics", "role": "Workflow automation", "roundUSD": 150000000},
    {"name": "Pallet", "industry": "Freight & logistics", "role": "Workflow automation", "roundUSD": 27000000},
    {"name": "Boon AI", "industry": "Freight & logistics", "role": "Workflow automation", "roundUSD": 20500000},
    {"name": "Augment", "industry": "Freight & logistics", "role": "Workflow automation", "roundUSD": 100000000},
    {"name": "Nauta", "industry": "Freight & logistics", "role": "Shared system", "roundUSD": 7000000},
    {"name": "Cargado", "industry": "Freight & logistics", "role": "Operator or marketplace", "roundUSD": 12000000},
    {"name": "Freehand", "industry": "Manufacturing", "role": "Workflow automation", "roundUSD": 75000000},
    {"name": "Didero", "industry": "Manufacturing", "role": "Workflow automation", "roundUSD": 30000000},
    {"name": "Parspec", "industry": "Manufacturing", "role": "Shared system", "roundUSD": 20000000},
    {"name": "Modern Industrials", "industry": "Manufacturing", "role": "Workflow automation", "roundUSD": 6000000},
    {"name": "Bravi", "industry": "Manufacturing", "role": "Assistant", "roundUSD": 1800000},
    {"name": "Adaptive", "industry": "Construction", "role": "Shared system", "roundUSD": 30000000},
    {"name": "Trunk Tools", "industry": "Construction", "role": "Workflow automation", "roundUSD": 40000000},
    {"name": "Pulley", "industry": "Construction", "role": "Operator or marketplace", "roundUSD": 41000000},
    {"name": "Bobyard", "industry": "Construction", "role": "Assistant", "roundUSD": 35000000},
    {"name": "Attentive.ai (Beam AI)", "industry": "Construction", "role": "Workflow automation", "roundUSD": 31000000},
    {"name": "Document Crunch", "industry": "Construction", "role": "Assistant", "roundUSD": 21500000},
    {"name": "Agave", "industry": "Construction", "role": "Shared system", "roundUSD": 15000000},
    {"name": "Rebar", "industry": "Construction", "role": "Assistant", "roundUSD": 14000000},
    {"name": "Buildcheck", "industry": "Construction", "role": "Assistant", "roundUSD": 12000000},
    {"name": "Build", "industry": "Construction", "role": "Operator or marketplace", "roundUSD": 8500000},
    {"name": "SubBase", "industry": "Construction", "role": "Shared system", "roundUSD": 7000000},
    {"name": "Quotr AI", "industry": "Construction", "role": "Workflow automation", "roundUSD": 4000000},
    {"name": "Bild AI", "industry": "Construction", "role": "Assistant", "roundUSD": 3100000},
    {"name": "Netic", "industry": "Facilities & HVAC", "role": "Assistant", "roundUSD": 23000000},
    {"name": "Solea AI", "industry": "Facilities & HVAC", "role": "Workflow automation", "roundUSD": 10000000},
    {"name": "Runwise", "industry": "Facilities & HVAC", "role": "Assistant", "roundUSD": 55000000},
    {"name": "ServiceUp", "industry": "Fleet & equipment", "role": "Shared system", "roundUSD": 55000000},
    {"name": "Garage", "industry": "Fleet & equipment", "role": "Operator or marketplace", "roundUSD": 41000000},
    {"name": "Octonomy", "industry": "Fleet & equipment", "role": "Workflow automation", "roundUSD": 20000000},
    {"name": "Toma", "industry": "Fleet & equipment", "role": "Assistant", "roundUSD": 17000000},
    {"name": "Moab", "industry": "Fleet & equipment", "role": "Workflow automation", "roundUSD": 8000000},
    {"name": "ConverzAI", "industry": "Staffing", "role": "Assistant", "roundUSD": 16000000},
    {"name": "Firstwork", "industry": "Staffing", "role": "Workflow automation", "roundUSD": 15000000},
    {"name": "Vitalize", "industry": "Staffing", "role": "Workflow automation", "roundUSD": 31000000},
    {"name": "WorkWhile", "industry": "Staffing", "role": "Operator or marketplace", "roundUSD": 23000000},
    {"name": "Phoebe", "industry": "Staffing", "role": "Workflow automation", "roundUSD": 9500000},
    {"name": "Tennr", "industry": "Healthcare", "role": "Workflow automation", "roundUSD": 101000000},
    {"name": "Cohere Health", "industry": "Healthcare", "role": "Shared system", "roundUSD": 90000000},
    {"name": "Alaffia Health", "industry": "Healthcare", "role": "Workflow automation", "roundUSD": 55000000},
    {"name": "Adaptive Innovations", "industry": "Healthcare", "role": "Operator or marketplace", "roundUSD": 50000000},
    {"name": "Prosper AI", "industry": "Healthcare", "role": "Workflow automation", "roundUSD": 30000000},
    {"name": "Exacare AI", "industry": "Healthcare", "role": "Workflow automation", "roundUSD": 30000000},
    {"name": "Autonomize AI", "industry": "Healthcare", "role": "Workflow automation", "roundUSD": 28000000},
    {"name": "Rivio", "industry": "Healthcare", "role": "Workflow automation", "roundUSD": 14000000},
    {"name": "Century", "industry": "Healthcare", "role": "Workflow automation", "roundUSD": 5000000},
    {"name": "Claim Health", "industry": "Healthcare", "role": "Workflow automation", "roundUSD": 4400000},
    {"name": "Ember AI", "industry": "Healthcare", "role": "Workflow automation", "roundUSD": 4300000},
    {"name": "Corgi", "industry": "Insurance", "role": "Operator or marketplace", "roundUSD": 106000000},
    {"name": "Federato", "industry": "Insurance", "role": "Assistant", "roundUSD": 100000000},
    {"name": "Liberate", "industry": "Insurance", "role": "Workflow automation", "roundUSD": 50000000},
    {"name": "Pace", "industry": "Insurance", "role": "Workflow automation", "roundUSD": 46000000},
    {"name": "Sixfold", "industry": "Insurance", "role": "Assistant", "roundUSD": 30000000},
    {"name": "FurtherAI", "industry": "Insurance", "role": "Workflow automation", "roundUSD": 25000000},
    {"name": "Reserv", "industry": "Insurance", "role": "Operator or marketplace", "roundUSD": 25000000},
    {"name": "Irys Insurtech", "industry": "Insurance", "role": "Assistant", "roundUSD": 12500000},
    {"name": "Elysian", "industry": "Insurance", "role": "Operator or marketplace", "roundUSD": 6000000},
    {"name": "Strada", "industry": "Insurance", "role": "Assistant", "roundUSD": 1800000},
    {"name": "Rillet", "industry": "Finance", "role": "Workflow automation", "roundUSD": 100000000},
    {"name": "Campfire", "industry": "Finance", "role": "Workflow automation", "roundUSD": 65000000},
    {"name": "DualEntry", "industry": "Finance", "role": "Workflow automation", "roundUSD": 90000000},
    {"name": "Numeric", "industry": "Finance", "role": "Assistant", "roundUSD": 50800000},
    {"name": "Causa Prima", "industry": "Finance", "role": "Shared system", "roundUSD": 20000000},
    {"name": "Nominal", "industry": "Finance", "role": "Workflow automation", "roundUSD": 20000000},
    {"name": "Fazeshift", "industry": "Finance", "role": "Workflow automation", "roundUSD": 17000000},
    {"name": "Wonderful", "industry": "Cross-industry", "role": "Workflow automation", "roundUSD": 550000000},
    {"name": "Lyzr", "industry": "Cross-industry", "role": "Workflow automation", "roundUSD": 100000000},
    {"name": "Gumloop", "industry": "Cross-industry", "role": "Workflow automation", "roundUSD": 50000000},
    {"name": "Sema4.ai", "industry": "Cross-industry", "role": "Workflow automation", "roundUSD": 25000000},
    {"name": "Concept (Operator)", "industry": "Cross-industry", "role": "Workflow automation", "roundUSD": 18500000},
    {"name": "Runbook", "industry": "Cross-industry", "role": "Workflow automation", "roundUSD": 15000000},
    {"name": "Convergence", "industry": "Cross-industry", "role": "Workflow automation", "roundUSD": 12000000},
    {"name": "Evos", "industry": "Cross-industry", "role": "Workflow automation", "roundUSD": 9000000}
  ];
  const dollars = n => '$' + (n / 1e6).toLocaleString('en-US', {maximumFractionDigits: 2}) + 'M';
  const percent = (n, total) => (n / total * 100).toFixed(1).replace(/\.0$/, '') + '%';
  const sum = items => items.reduce((total, row) => total + row.roundUSD, 0);
  const short = {
    'Cross-industry':'Cross-industry', 'Freight & logistics':'Freight',
    'Facilities & HVAC':'Facilities', 'Fleet & equipment':'Fleet'
  };
  const industries = ["Freight & logistics", "Manufacturing", "Construction", "Facilities & HVAC", "Fleet & equipment", "Staffing", "Healthcare", "Insurance", "Finance", "Cross-industry"].map(name => ({
    name, rows: eligible.filter(row => row.industry === name)
  })).sort((a,b) => sum(b.rows) - sum(a.rows));
  let money = true;
  let selected;
  const amount = rows => money ? sum(rows) : rows.length;
  const format = value => money ? dollars(value) : String(value);

  function add(parent, tag, text, css) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (css) node.className = css;
    parent.append(node);
    return node;
  }

  function selectCell(cell, group, segment, role) {
    el('[aria-pressed="true"].block')?.setAttribute('aria-pressed','false');
    cell.setAttribute('aria-pressed','true');
    selected = cell.dataset.key;
    const reading = el('.reading');
    reading.replaceChildren();
    const name = group[0].industry;
    const share = percent(amount(segment), amount(group));
    const title = add(reading, 'b', name + ' · ' + role);
    title.style.setProperty('--tone', cell.style.getPropertyValue('--tone'));
    add(reading, 'span', money
      ? dollars(sum(segment)) + ' of ' + dollars(sum(group)) + ' in this group (' + share + ')'
      : segment.length + ' of ' + group.length + ' companies in this group (' + share + ')');
    const list = el('.funders');
    list.replaceChildren();
    el('.contributors summary').textContent = 'View ' + segment.length + (segment.length === 1 ? ' company' : ' companies') + ' and round amounts';
    for (const row of segment) {
      const link = add(list, 'a');
      link.href = 'https://sptr11.github.io/vertical-ai-agents/#company=' + row.name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'');
      add(link, 'span', row.name + ' ↗');
      add(link, 'b', dollars(row.roundUSD));
    }
  }

  function draw() {
    const keep = row => !el('#outlier').checked || row.name !== 'Wonderful';
    const rows = eligible.filter(keep);
    const total = amount(rows);
    const unit = money ? 'reported dollars' : 'companies';
    el('#chart-instructions').textContent = (compact.matches
      ? 'Row height shows each industry’s share of ' + unit + '. Color widths'
      : 'Column width shows each industry’s share of ' + unit + '. Color heights') +
      ' show the mix of responsibilities within it. Select a rectangle for details.';
    el('#chart-total').textContent = '$' + (sum(rows)/1e9).toFixed(2) + 'B across ' + rows.length + ' companies';
    const key = el('.role-key');
    key.replaceChildren();
    roles.forEach((role,i) => {
      const part = amount(rows.filter(row => row.role===role));
      const label = add(key,'div',role);
      label.style.setProperty('--tone',palette[i]);
      add(label,'b',percent(part,total));
    });
    chart.classList.toggle('tight', !money || el('#outlier').checked);
    chart.replaceChildren();
    let initial;
    for (const {name,rows:all} of industries) {
      const group = all.filter(keep);
      const band = add(chart,'div',null,'band');
      band.style.flex = amount(group) + ' 0 0';
      const caption = add(band,'div',null,'caption');
      add(caption,'b',compact.matches ? short[name] || name : name);
      add(caption,'span',format(amount(group)));
      const track = add(band,'div',null,'blocks');
      roles.forEach((role,i) => {
        const segment = group.filter(row=>row.role===role).sort((a,b)=>b.roundUSD-a.roundUSD);
        if (!segment.length) return;
        const block = add(track,'button',null,'block');
        const value = amount(segment);
        block.style.flex = value + ' 0 0';
        block.style.setProperty('--tone', palette[i]);
        block.dataset.key = name + '/' + role;
        block.setAttribute('aria-pressed','false');
        const text = format(value);
        block.setAttribute('aria-label',name + ', ' + role + ', ' + text + (money?'':' companies') + ', ' + percent(value,amount(group)) + ' of the industry');
        const activate = () => selectCell(block, group, segment, role);
        block.onclick = () => {
          activate();
          el('.contributors').open = true;
          el('.contributors').scrollIntoView({block:'nearest'});
        };
        block.onfocus = activate;
        block.onpointerenter = event => {
          if (event.pointerType==='mouse' && !el('.contributors').open) activate();
        };
        if (!initial || block.dataset.key === selected) initial = activate;
        add(block,'span',text);
      });
    }
    initial();
    // Avoid distorting the area of a small cell to fit its label.
    for (const label of chart.querySelectorAll('.block span')) {
      const block = label.parentNode;
      label.hidden = block.clientWidth < label.offsetWidth+12 || block.clientHeight < 25;
    }
  }

  for (const button of figure.querySelectorAll('[data-measure]')) {
    button.onclick = () => {
      money = button.dataset.measure === 'roundUSD';
      for (const other of figure.querySelectorAll('[data-measure]'))
        other.setAttribute('aria-pressed',String(other===button));
      draw();
    };
  }
  el('#outlier').onchange = draw;
  figure.hidden = false;
  draw();
  if (location.hash === '#funding') figure.scrollIntoView();
  let width = chart.clientWidth;
  new ResizeObserver(() => {
    if (width !== chart.clientWidth) {
      width = chart.clientWidth;
      draw();
    }
  }).observe(chart);
})();
