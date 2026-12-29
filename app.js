(function () {
  let state = window.loadPrismaState();
  let adminUnlocked = false;

  const MONTHS = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];

  const wizard = {
    step: 1,
    etapa: '',
    disciplina: '',
    modelo: ''
  };

  // ==================== HELPERS ====================
  function formatBRL(val) {
    return Number(val || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  function calcWithGeo(base, pct) {
    if (Number(base) === 70 && Number(pct) === 30) return 90;
    return Math.round(Number(base) * (1 + Number(pct) / 100));
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove('show'), 2800);
  }

  function uid(prefix) {
    return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  }

  // ==================== 3D CUBE INTRO ====================
  function initIntro() {
    const overlay = document.getElementById('intro-cube-overlay');
    const skipBtn = document.getElementById('skip-intro-btn');
    const replayBtn = document.getElementById('replay-intro-btn');

    function hideIntro() {
      overlay.classList.add('fade-out');
    }

    let timer = setTimeout(hideIntro, 2450);

    skipBtn.addEventListener('click', () => {
      clearTimeout(timer);
      hideIntro();
    });

    replayBtn.addEventListener('click', () => {
      const cube = overlay.querySelector('.cube');
      const caption = overlay.querySelector('.intro-brand-caption');
      overlay.classList.remove('fade-out');
      cube.style.animation = 'none';
      caption.style.animation = 'none';
      void cube.offsetWidth;
      cube.style.animation = '';
      caption.style.animation = '';
      clearTimeout(timer);
      timer = setTimeout(hideIntro, 2450);
    });
  }

  // ==================== NAVIGATION ====================
  function goToPage(pageName) {
    document.querySelectorAll('.page-section').forEach((sec) => {
      sec.classList.toggle('active', sec.id === `page-${pageName}`);
    });
    document.querySelectorAll('.nav-link').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.page === pageName);
    });
    document.getElementById('main-nav').classList.remove('open');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function initNavigation() {
    document.querySelectorAll('[data-page]').forEach((btn) => {
      btn.addEventListener('click', () => goToPage(btn.dataset.page));
    });
    document.querySelectorAll('[data-go-page]').forEach((btn) => {
      btn.addEventListener('click', () => goToPage(btn.dataset.goPage));
    });
    document.querySelector('.brand-lockup').addEventListener('click', (e) => {
      e.preventDefault();
      goToPage('apresentacao');
    });
    const mobileBtn = document.getElementById('mobile-menu-btn');
    mobileBtn.addEventListener('click', () => {
      const nav = document.getElementById('main-nav');
      const isOpen = nav.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // ==================== RENDER PRESENTATION ====================
  function renderSiteTexts() {
    document.getElementById('header-brand-name').textContent = state.site.name;
    document.getElementById('header-brand-slogan').textContent = state.site.slogan;
    document.getElementById('footer-slogan-text').textContent = state.site.slogan;
    document.getElementById('hero-kicker-text').textContent = state.site.heroKicker;
    document.getElementById('hero-emblem-quote').textContent = state.site.emblemQuote;
    document.getElementById('hero-emblem-img').src = state.site.emblemPhoto || 'assets/logo-red.jpg';
    document.getElementById('monitors-lead-text').textContent = state.site.monitorsLead;

    const titleEl = document.getElementById('hero-title-text');
    const slogan = state.site.slogan;
    if (state.site.heroTitle.includes(slogan)) {
      const parts = state.site.heroTitle.split(slogan);
      titleEl.innerHTML = `${parts[0]}<span class="text-red">${slogan}</span>${parts[1] || ''}`;
    } else {
      titleEl.textContent = state.site.heroTitle;
    }

    document.getElementById('hero-desc-text').textContent = state.site.heroDesc;
    document.getElementById('hero-hour-price').textContent = formatBRL(state.pricing.horaAula);
  }

  function renderMonitors() {
    const grid = document.getElementById('monitors-grid');
    grid.innerHTML = state.monitors
      .map(
        (m) => `
        <article class="monitor-card">
          <div class="monitor-photo-wrap">
            <img src="${m.photo}" alt="Foto de ${m.name}" />
          </div>
          <div class="monitor-body">
            <span class="monitor-subject-tag">${m.role}</span>
            <h3>${m.name}</h3>
            <p class="monitor-meta">${m.age} anos &bull; UESB</p>
            <p class="monitor-bio">${m.bio}</p>
          </div>
        </article>`
      )
      .join('');
  }

  function renderPricingOverview() {
    const p = state.pricing;
    const fund3mGeo = calcWithGeo(p.fund3m, p.geoPct);
    const fundPosGeo = calcWithGeo(p.fundPos, p.geoPct);

    const grid = document.getElementById('pricing-overview-grid');
    grid.innerHTML = `
      <article class="price-card">
        <div>
          <span class="price-badge">6º ao 9º ano</span>
          <h3>Ensino Fundamental II</h3>
          <ul class="price-list">
            <li><span>Primeiros 3 meses (Matemática)</span><strong>${formatBRL(p.fund3m)}/mês</strong></li>
            <li><span>Primeiros 3 meses (+ Geometria ${p.geoPct}%)</span><strong>${formatBRL(fund3mGeo)}/mês</strong></li>
            <li><span>Após 3 meses (Matemática)</span><strong>${formatBRL(p.fundPos)}/mês</strong></li>
            <li><span>Após 3 meses (+ Geometria ${p.geoPct}%)</span><strong>${formatBRL(fundPosGeo)}/mês</strong></li>
          </ul>
        </div>
        <p class="price-footnote">Após os 3 primeiros meses, a mensalidade permanece fixa (exceto reajuste anual).</p>
      </article>

      <article class="price-card featured">
        <div>
          <span class="price-badge">1ª à 3ª série</span>
          <h3>Ensino Médio</h3>
          <ul class="price-list">
            <li><span>Primeiros 3 meses</span><strong>${formatBRL(p.em3m)}/mês</strong></li>
            <li><span>Após 3 meses (+${p.geoPct}% fixo)</span><strong>${formatBRL(p.emPos)}/mês</strong></li>
            <li><span>Ciências e Biologia</span><strong>Online (EAD)</strong></li>
          </ul>
        </div>
        <p class="price-footnote">Preparação focada em provas escolares, ENEM e vestibulares.</p>
      </article>

      <article class="price-card featured">
        <div>
          <span class="price-badge">Ensino Médio Concluído</span>
          <h3>Preparatório Vestibular</h3>
          <ul class="price-list">
            <li><span>Primeiros 3 meses</span><strong>${formatBRL(p.vest3m || p.em3m)}/mês</strong></li>
            <li><span>Após 3 meses (fixo)</span><strong>${formatBRL(p.vestPos || p.emPos)}/mês</strong></li>
            <li><span>Modalidade</span><strong>Apenas Mensalidade</strong></li>
          </ul>
        </div>
        <p class="price-footnote">Exclusivo para alunos que já concluíram o Ensino Médio.</p>
      </article>

      <article class="price-card">
        <div>
          <span class="price-badge">Agendamento Flexível</span>
          <h3>Modalidade Hora-Aula</h3>
          <ul class="price-list">
            <li><span>Valor por hora de aula</span><strong>${formatBRL(p.horaAula)}/hora</strong></li>
            <li><span>Encontro padrão (2h)</span><strong>${formatBRL(p.horaAula * 2)}</strong></li>
            <li><span>Agendamento</span><strong>Dia e horário</strong></li>
          </ul>
        </div>
        <p class="price-footnote">Disponível para Fundamental II e Ensino Médio.</p>
      </article>
    `;

    document.getElementById('wizard-fund-hint').textContent = `Mensalidade a partir de ${formatBRL(p.fund3m)}/mês ou ${formatBRL(p.horaAula)}/hora`;
    document.getElementById('wizard-em-hint').textContent = `Mensalidade a partir de ${formatBRL(p.em3m)}/mês ou ${formatBRL(p.horaAula)}/hora`;
    document.getElementById('wizard-vest-hint').textContent = `Apenas Mensalidade: a partir de ${formatBRL(p.vest3m || p.em3m)}/mês`;
  }

  // ==================== CONTEÚDOS POR SÉRIE ====================
  function renderContents() {
    const serie = document.getElementById('filter-serie').value;
    const disc = document.getElementById('filter-disciplina').value;
    const tipo = document.getElementById('filter-tipo').value;
    const query = document.getElementById('filter-busca').value.trim().toLowerCase();

    const filtered = state.contents.filter((item) => {
      if (serie !== 'todas' && item.serie !== serie) return false;
      if (disc !== 'todas' && item.disciplina !== disc) return false;
      if (tipo !== 'todos' && item.tipo !== tipo) return false;
      if (query && !`${item.title} ${item.desc} ${item.disciplina} ${item.serie}`.toLowerCase().includes(query)) {
        return false;
      }
      return true;
    });

    const grid = document.getElementById('contents-grid');
    if (filtered.length === 0) {
      grid.innerHTML = `<div class="p-box">Nenhum material encontrado para este filtro. Você pode adicionar novos conteúdos na área de Administração.</div>`;
      return;
    }

    grid.innerHTML = filtered
      .map(
        (c) => `
        <article class="content-card">
          <div>
            <div class="content-tags">
              <span class="tag tag-dark">${c.serie}</span>
              <span class="tag tag-red">${c.disciplina}</span>
              <span class="tag">${c.tipo}</span>
            </div>
            <h3>${c.title}</h3>
            <p>${c.desc}</p>
          </div>
          <div>
            ${
              c.link
                ? `<a href="${c.link}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Acessar Material &rarr;</a>`
                : `<button type="button" class="btn btn-outline-dark btn-sm" data-request-material="${c.title}">Solicitar nas Aulas</button>`
            }
          </div>
        </article>`
      )
      .join('');

    grid.querySelectorAll('[data-request-material]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.getElementById('aluno-dificuldades').value = `Gostaria de estudar o material: ${btn.dataset.requestMaterial}`;
        goToPage('matricula');
        showToast('Material adicionado à sua solicitação de matrícula!');
      });
    });
  }

  function initContentFilters() {
    ['filter-serie', 'filter-disciplina', 'filter-tipo', 'filter-busca'].forEach((id) => {
      document.getElementById(id).addEventListener('input', renderContents);
    });
  }

  // ==================== WIZARD (MATRÍCULA PROGRESSIVA) ====================
  function setWizardStep(stepNum) {
    wizard.step = stepNum;
    document.querySelectorAll('.wizard-panel').forEach((p, idx) => {
      p.classList.toggle('active', idx + 1 === stepNum);
    });
    document.querySelectorAll('#wizard-steps-bar .w-step').forEach((s) => {
      const n = Number(s.dataset.step);
      s.classList.toggle('active', n === stepNum);
      s.classList.toggle('done', n < stepNum);
    });
  }

  function getSelectedMonthlyPrices() {
    const p = state.pricing;
    if (wizard.etapa === 'Vestibular') {
      return {
        first3: p.vest3m || p.em3m,
        after3: p.vestPos || p.emPos
      };
    }
    const isEM = wizard.etapa === 'Ensino Médio';
    const discObj = state.disciplines.find((d) => d.name === wizard.disciplina);
    const hasGeo = discObj ? discObj.hasGeo : wizard.disciplina.includes('Geometria');
    if (isEM) {
      return {
        first3: p.em3m,
        after3: p.emPos
      };
    }
    return {
      first3: hasGeo ? calcWithGeo(p.fund3m, p.geoPct) : p.fund3m,
      after3: hasGeo ? calcWithGeo(p.fundPos, p.geoPct) : p.fundPos
    };
  }

  function renderWizardDisciplines() {
    const grid = document.getElementById('wizard-disciplines-grid');
    grid.innerHTML = state.disciplines
      .map(
        (d) => `
        <button type="button" class="choice-card" data-select-disciplina="${d.name}">
          <span class="choice-badge">Monitor: ${d.monitor}</span>
          <h3>${d.name}</h3>
          <p>${d.desc}</p>
          <span class="choice-meta">${d.modality}</span>
        </button>`
      )
      .join('');

    grid.querySelectorAll('[data-select-disciplina]').forEach((btn) => {
      btn.addEventListener('click', () => {
        wizard.disciplina = btn.dataset.selectDisciplina;
        document.getElementById('pill-disciplina').textContent = `${wizard.etapa} • ${wizard.disciplina}`;

        const prices = getSelectedMonthlyPrices();
        document.getElementById('price-mensalidade-dinamico').textContent =
          `${formatBRL(prices.first3)}/mês (3 primeiros meses) • ${formatBRL(prices.after3)}/mês (após 3 meses)`;
        document.getElementById('price-hora-dinamico').textContent = `${formatBRL(state.pricing.horaAula)} / hora`;
        document.getElementById('mensalidade-regra-nota').textContent =
          `Nos 3 primeiros meses: ${formatBRL(prices.first3)}/mês. Depois dos 3 meses: valor fixo de ${formatBRL(prices.after3)}/mês (sem alterações, salvo reajuste anual).`;

        const btnHora = document.getElementById('btn-plan-hora');
        const btnMens = document.getElementById('btn-plan-mensalidade');
        const subMens = document.getElementById('subpanel-mensalidade');
        const subHora = document.getElementById('subpanel-hora');

        if (wizard.etapa === 'Vestibular') {
          btnHora.classList.add('hidden');
          btnMens.classList.add('selected');
          wizard.modelo = 'Mensalidade';
          subMens.classList.remove('hidden');
          subHora.classList.add('hidden');
        } else {
          btnHora.classList.remove('hidden');
          btnMens.classList.remove('selected');
          btnHora.classList.remove('selected');
          subMens.classList.add('hidden');
          subHora.classList.add('hidden');
        }
        setWizardStep(3);
      });
    });
  }

  function renderWizardHorarios() {
    const sel = document.getElementById('hora-horario');
    sel.innerHTML = state.horarios.map((h) => `<option value="${h}">${h}</option>`).join('');
  }

  function renderMonthsCheckboxes() {
    const container = document.getElementById('months-checkboxes');
    container.innerHTML = MONTHS.map(
      (m) => `<label class="chip-check"><input type="checkbox" value="${m}" /> ${m}</label>`
    ).join('');
  }

  function updateWizardPixDisplay() {
    document.getElementById('wiz-pix-tipo').textContent = state.pix.tipo;
    document.getElementById('wiz-pix-chave').textContent = state.pix.chave;
    document.getElementById('wiz-pix-titular').textContent = state.pix.titular;
  }

  function initWizard() {
    renderMonthsCheckboxes();
    renderWizardDisciplines();
    renderWizardHorarios();
    updateWizardPixDisplay();

    // Step 1 -> Step 2
    document.querySelectorAll('[data-select-etapa]').forEach((btn) => {
      btn.addEventListener('click', () => {
        wizard.etapa = btn.dataset.selectEtapa;
        document.getElementById('pill-etapa').textContent = wizard.etapa;
        setWizardStep(2);
      });
    });

    // Step 3 model selection
    document.querySelectorAll('[data-select-modelo]').forEach((btn) => {
      btn.addEventListener('click', () => {
        wizard.modelo = btn.dataset.selectModelo;
        document.querySelectorAll('[data-select-modelo]').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');

        const subM = document.getElementById('subpanel-mensalidade');
        const subH = document.getElementById('subpanel-hora');
        if (wizard.modelo === 'Mensalidade') {
          subM.classList.remove('hidden');
          subH.classList.add('hidden');
        } else {
          subH.classList.remove('hidden');
          subM.classList.add('hidden');
        }
      });
    });

    // Hora-aula live total preview
    const duracaoEl = document.getElementById('hora-duracao');
    duracaoEl.addEventListener('change', () => {
      const total = Number(duracaoEl.value) * Number(state.pricing.horaAula);
      document.getElementById('hora-total-preview').textContent = formatBRL(total);
    });

    document.getElementById('btn-next-from-mensalidade').addEventListener('click', () => {
      const selectedMonths = Array.from(document.querySelectorAll('#months-checkboxes input:checked')).map((i) => i.value);
      if (selectedMonths.length === 0) {
        showToast('Selecione pelo menos um mês desejado.');
        return;
      }
      const prices = getSelectedMonthlyPrices();
      document.getElementById('pill-modelo').textContent = `Mensalidade (${selectedMonths.length} mês/es) • ${formatBRL(prices.first3)}`;
      updateWizardPixDisplay();
      setWizardStep(4);
    });

    document.getElementById('btn-next-from-hora').addEventListener('click', () => {
      const dataAula = document.getElementById('hora-data').value;
      if (!dataAula) {
        showToast('Informe a data desejada para a aula.');
        return;
      }
      const dur = Number(document.getElementById('hora-duracao').value);
      const total = dur * Number(state.pricing.horaAula);
      document.getElementById('pill-modelo').textContent = `Hora-Aula (${dur}h) • ${formatBRL(total)}`;
      updateWizardPixDisplay();
      setWizardStep(4);
    });

    // Back buttons
    document.querySelectorAll('[data-wizard-back]').forEach((btn) => {
      btn.addEventListener('click', () => setWizardStep(Number(btn.dataset.wizardBack)));
    });

    // Copy Pix in wizard
    document.getElementById('btn-copy-pix-wizard').addEventListener('click', () => {
      navigator.clipboard?.writeText(state.pix.chave);
      showToast('Chave Pix copiada!');
    });

    // Submit Step 4 -> Step 5
    document.getElementById('enrollment-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const nome = document.getElementById('aluno-nome').value.trim();
      const serie = document.getElementById('aluno-serie').value.trim();
      const escola = document.getElementById('aluno-escola').value.trim();
      const resp = document.getElementById('resp-nome').value.trim();
      const whats = document.getElementById('resp-whatsapp').value.trim();
      const pagForma = document.getElementById('pag-forma').value;
      const melhorDia = document.getElementById('pag-melhor-dia').value.trim() || 'A combinar';
      const dispositivo = document.getElementById('aluno-dispositivo').value;
      const dificuldades = document.getElementById('aluno-dificuldades').value.trim() || 'Nenhuma informada';

      let agendaResumo = '';
      let valorResumo = '';

      if (wizard.modelo === 'Mensalidade') {
        const months = Array.from(document.querySelectorAll('#months-checkboxes input:checked')).map((i) => i.value);
        const dias = Array.from(document.querySelectorAll('#mens-dias-chips input:checked')).map((i) => i.value);
        const turno = document.getElementById('mens-turno').value;
        const inicio = document.getElementById('mens-inicio').value || 'A combinar';
        const prices = getSelectedMonthlyPrices();
        agendaResumo = `Meses: ${months.join(', ')} | Turno: ${turno} | Dias: ${dias.join(', ') || 'A combinar'} | Início: ${inicio}`;
        valorResumo = `${formatBRL(prices.first3)}/mês (3 primeiros meses) -> ${formatBRL(prices.after3)}/mês fixo após 3 meses`;
      } else {
        const dataAula = document.getElementById('hora-data').value;
        const horario = document.getElementById('hora-horario').value;
        const dur = Number(document.getElementById('hora-duracao').value);
        const dias = Array.from(document.querySelectorAll('#hora-dias-chips input:checked')).map((i) => i.value);
        const total = dur * Number(state.pricing.horaAula);
        agendaResumo = `Data: ${dataAula} às ${horario} (${dur}h)` + (dias.length ? ` | Recorrente: ${dias.join(', ')}` : '');
        valorResumo = `${formatBRL(total)} (${dur}h × ${formatBRL(state.pricing.horaAula)})`;
      }

      const newStudent = {
        id: uid('stu'),
        nome,
        serie,
        escola,
        etapa: wizard.etapa,
        disciplina: wizard.disciplina,
        modelo: wizard.modelo,
        agenda: agendaResumo,
        valor: valorResumo,
        responsavel: resp,
        whatsapp: whats,
        pagamento: pagForma,
        melhorDia,
        dispositivo,
        dificuldades,
        createdAt: new Date().toISOString().slice(0, 10)
      };

      state.students.unshift(newStudent);
      window.savePrismaState(state);
      refreshAdminTables();

      const msg = [
        `*NOVA MATRÍCULA / AGENDAMENTO — ${state.site.name}*`,
        `Estudante: ${nome}`,
        `Etapa / Série: ${wizard.etapa} — ${serie}`,
        `Escola: ${escola}`,
        `Disciplina: ${wizard.disciplina}`,
        `Modelo: ${wizard.modelo}`,
        `Agenda / Meses: ${agendaResumo}`,
        `Valor: ${valorResumo}`,
        `Responsável: ${resp}`,
        `WhatsApp: ${whats}`,
        `Pagamento: ${pagForma} (Melhor dia: ${melhorDia})`,
        `Chave Pix (${state.pix.tipo}): ${state.pix.chave}`,
        `Acesso à internet (EAD): ${dispositivo}`,
        `Conteúdos / Dificuldades: ${dificuldades}`
      ].join('\n');

      document.getElementById('whatsapp-summary-preview').textContent = msg;
      const cleanNumber = state.site.whatsapp.replace(/\D/g, '');
      document.getElementById('whatsapp-direct-link').href = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(msg)}`;

      setWizardStep(5);
      showToast('Cadastro salvo e link do WhatsApp gerado!');
    });

    document.getElementById('btn-copy-summary').addEventListener('click', () => {
      const txt = document.getElementById('whatsapp-summary-preview').textContent;
      navigator.clipboard?.writeText(txt);
      showToast('Resumo copiado!');
    });

    document.getElementById('btn-new-enrollment').addEventListener('click', () => {
      document.getElementById('enrollment-form').reset();
      setWizardStep(1);
    });
  }

  // ==================== ADMIN PANEL ====================
  function refreshAdminSelects() {
    const options = state.students.length
      ? state.students.map((s) => `<option value="${s.nome}">${s.nome} (${s.serie})</option>`).join('')
      : `<option value="">Nenhum aluno cadastrado ainda</option>`;

    document.getElementById('att-student').innerHTML = options;
    document.getElementById('dp-student').innerHTML = options;
  }

  function refreshAdminTables() {
    refreshAdminSelects();

    // Attendance
    const attBody = document.getElementById('attendance-tbody');
    attBody.innerHTML = state.attendance.length
      ? state.attendance
          .map(
            (a) => `
          <tr>
            <td>${a.date}</td>
            <td><strong>${a.student}</strong></td>
            <td>${a.time}</td>
            <td><span class="status-badge ${a.status === 'Presente' ? 'status-presente' : 'status-falta'}">${a.status}</span></td>
            <td>${a.obs || '-'}</td>
            <td><button type="button" class="btn-delete-row" data-del-att="${a.id}">Remover</button></td>
          </tr>`
          )
          .join('')
      : `<tr><td colspan="6">Nenhuma chamada registrada.</td></tr>`;

    attBody.querySelectorAll('[data-del-att]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.attendance = state.attendance.filter((x) => x.id !== btn.dataset.delAtt);
        window.savePrismaState(state);
        refreshAdminTables();
      });
    });

    // Students
    const stuBody = document.getElementById('students-tbody');
    stuBody.innerHTML = state.students.length
      ? state.students
          .map(
            (s) => `
          <tr>
            <td><strong>${s.nome}</strong><br><small>${s.responsavel || ''}</small></td>
            <td>${s.etapa}<br><small>${s.serie}</small></td>
            <td>${s.disciplina}<br><small>${s.modelo}</small></td>
            <td><small>${s.agenda}</small></td>
            <td><strong>${s.valor}</strong></td>
            <td>${s.whatsapp || '-'}</td>
            <td><button type="button" class="btn-delete-row" data-del-stu="${s.id}">Remover</button></td>
          </tr>`
          )
          .join('')
      : `<tr><td colspan="7">Nenhum aluno cadastrado ainda.</td></tr>`;

    stuBody.querySelectorAll('[data-del-stu]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.students = state.students.filter((x) => x.id !== btn.dataset.delStu);
        window.savePrismaState(state);
        refreshAdminTables();
      });
    });

    // Payments
    const payBody = document.getElementById('payments-tbody');
    payBody.innerHTML = state.payments.length
      ? state.payments
          .map(
            (p) => `
          <tr>
            <td>${p.date}</td>
            <td><strong>${p.student}</strong></td>
            <td>${p.weekday}</td>
            <td>${p.hours}h</td>
            <td><strong>${formatBRL(p.total)}</strong></td>
            <td><button type="button" class="btn-delete-row" data-del-pay="${p.id}">Remover</button></td>
          </tr>`
          )
          .join('')
      : `<tr><td colspan="6">Nenhum pagamento lançado.</td></tr>`;

    payBody.querySelectorAll('[data-del-pay]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.payments = state.payments.filter((x) => x.id !== btn.dataset.delPay);
        window.savePrismaState(state);
        refreshAdminTables();
      });
    });

    // Admin Contents
    const cntBody = document.getElementById('admin-contents-tbody');
    cntBody.innerHTML = state.contents
      .map(
        (c) => `
        <tr>
          <td><strong>${c.title}</strong></td>
          <td>${c.serie}</td>
          <td>${c.disciplina}</td>
          <td>${c.tipo}</td>
          <td><button type="button" class="btn-delete-row" data-del-cnt="${c.id}">Remover</button></td>
        </tr>`
      )
      .join('');

    cntBody.querySelectorAll('[data-del-cnt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.contents = state.contents.filter((x) => x.id !== btn.dataset.delCnt);
        window.savePrismaState(state);
        refreshAdminTables();
        renderContents();
        showToast('Material removido.');
      });
    });
  }

  function populateAdminConfigs() {
    document.getElementById('cfg-pix-tipo').value = state.pix.tipo;
    document.getElementById('cfg-pix-chave').value = state.pix.chave;
    document.getElementById('cfg-pix-titular').value = state.pix.titular;
    document.getElementById('cfg-whatsapp').value = state.site.whatsapp;

    document.getElementById('cfg-hora').value = state.pricing.horaAula;
    document.getElementById('cfg-geo-pct').value = state.pricing.geoPct;
    document.getElementById('cfg-fund-3m').value = state.pricing.fund3m;
    document.getElementById('cfg-fund-pos').value = state.pricing.fundPos;
    document.getElementById('cfg-em-3m').value = state.pricing.em3m;
    document.getElementById('cfg-em-pos').value = state.pricing.emPos;
    document.getElementById('cfg-vest-3m').value = state.pricing.vest3m || state.pricing.em3m;
    document.getElementById('cfg-vest-pos').value = state.pricing.vestPos || state.pricing.emPos;

    document.getElementById('cfg-site-name').value = state.site.name;
    document.getElementById('cfg-site-slogan').value = state.site.slogan;
    document.getElementById('cfg-hero-kicker').value = state.site.heroKicker;
    document.getElementById('cfg-hero-title').value = state.site.heroTitle;
    document.getElementById('cfg-hero-desc').value = state.site.heroDesc;
    document.getElementById('cfg-emblem-quote').value = state.site.emblemQuote;
    document.getElementById('cfg-monitors-lead').value = state.site.monitorsLead;
    document.getElementById('cfg-horarios').value = state.horarios.join(', ');

    renderMonitorsEditor();
    renderAdminDisciplines();
  }

  function renderAdminDisciplines() {
    const list = document.getElementById('admin-disciplines-list');
    list.innerHTML = state.disciplines
      .map(
        (d, idx) => `
        <div class="p-box mt-12" style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
          <div>
            <strong>${d.name}</strong> <small>(${d.monitor})</small><br>
            <small>${d.modality}${d.hasGeo ? ' • +30% Geometria' : ''}</small>
          </div>
          <button type="button" class="btn-delete-row" data-del-disc="${idx}">Remover</button>
        </div>`
      )
      .join('');

    list.querySelectorAll('[data-del-disc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.disciplines.length <= 1) {
          showToast('Mantenha pelo menos 1 disciplina.');
          return;
        }
        state.disciplines.splice(Number(btn.dataset.delDisc), 1);
        window.savePrismaState(state);
        renderAdminDisciplines();
        renderWizardDisciplines();
        showToast('Disciplina removida.');
      });
    });
  }

  function renderMonitorsEditor() {
    const container = document.getElementById('admin-monitors-editor');
    container.innerHTML = state.monitors
      .map(
        (m, idx) => `
        <form class="monitor-edit-box styled-form" data-monitor-idx="${idx}">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
            <img src="${m.photo}" alt="${m.name}" class="monitor-edit-preview" />
            <button type="button" class="btn-delete-row" data-del-monitor="${idx}">Remover Monitor</button>
          </div>
          <div class="field">
            <label>Alterar Foto (Upload)</label>
            <input type="file" accept="image/*" class="mon-photo-input" />
          </div>
          <div class="form-row two-col">
            <div class="field"><label>Nome</label><input type="text" class="mon-name" value="${m.name}" required /></div>
            <div class="field"><label>Idade</label><input type="number" class="mon-age" value="${m.age}" required /></div>
          </div>
          <div class="field"><label>Área / Disciplina</label><input type="text" class="mon-role" value="${m.role}" required /></div>
          <div class="field"><label>Biografia</label><textarea class="mon-bio" rows="3" required>${m.bio}</textarea></div>
          <button type="submit" class="btn btn-primary btn-sm">Salvar Alterações</button>
        </form>`
      )
      .join('');

    container.querySelectorAll('[data-del-monitor]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.monitors.length <= 1) {
          showToast('Mantenha pelo menos 1 monitor na apresentação.');
          return;
        }
        state.monitors.splice(Number(btn.dataset.delMonitor), 1);
        window.savePrismaState(state);
        renderMonitors();
        renderMonitorsEditor();
        showToast('Monitor removido da apresentação.');
      });
    });

    container.querySelectorAll('.monitor-edit-box').forEach((form) => {
      const idx = Number(form.dataset.monitorIdx);
      let pendingPhoto = null;

      form.querySelector('.mon-photo-input').addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          pendingPhoto = reader.result;
          form.querySelector('.monitor-edit-preview').src = pendingPhoto;
        };
        reader.readAsDataURL(file);
      });

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        state.monitors[idx].name = form.querySelector('.mon-name').value.trim();
        state.monitors[idx].age = Number(form.querySelector('.mon-age').value);
        state.monitors[idx].role = form.querySelector('.mon-role').value.trim();
        state.monitors[idx].bio = form.querySelector('.mon-bio').value.trim();
        if (pendingPhoto) state.monitors[idx].photo = pendingPhoto;
        window.savePrismaState(state);
        renderMonitors();
        showToast('Monitor atualizado na apresentação!');
      });
    });
  }

  function initAdmin() {
    let activeMonitorProfile = null;
    const today = new Date().toISOString().slice(0, 10);
    document.getElementById('att-date').value = today;
    document.getElementById('dp-date').value = today;

    function renderAdminProfileSelect() {
      const sel = document.getElementById('admin-profile-select');
      sel.innerHTML = state.adminProfiles
        .map((p) => `<option value="${p.id}">${p.name} — ${p.role}</option>`)
        .join('');
    }
    renderAdminProfileSelect();

    document.getElementById('footer-monitor-adm-btn').addEventListener('click', () => {
      goToPage('admin');
    });

    if (window.location.hash === '#adm' || window.location.search.includes('adm=1')) {
      goToPage('admin');
    }

    document.getElementById('admin-login-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const profileId = document.getElementById('admin-profile-select').value;
      const pin = document.getElementById('admin-pin-input').value;
      const profile = state.adminProfiles.find((p) => p.id === profileId);

      if (profile && (pin === profile.pin || pin === state.site.adminPin)) {
        adminUnlocked = true;
        activeMonitorProfile = profile;
        document.getElementById('admin-logged-user').textContent = `${profile.name} (${profile.role})`;
        document.getElementById('nav-admin-btn').classList.remove('hidden');
        document.getElementById('admin-login-box').classList.add('hidden');
        document.getElementById('admin-dashboard').classList.remove('hidden');
        refreshAdminTables();
        populateAdminConfigs();
        showToast(`Bem-vindo(a), ${profile.name}!`);
      } else {
        showToast('Senha incorreta para este perfil de monitor.');
      }
    });

    document.getElementById('admin-logout-btn').addEventListener('click', () => {
      adminUnlocked = false;
      activeMonitorProfile = null;
      document.getElementById('nav-admin-btn').classList.add('hidden');
      document.getElementById('admin-dashboard').classList.add('hidden');
      document.getElementById('admin-login-box').classList.remove('hidden');
      document.getElementById('admin-pin-input').value = '';
      goToPage('apresentacao');
    });

    document.querySelectorAll('[data-admin-tab]').forEach((tab) => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('[data-admin-tab]').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        document.querySelectorAll('.admin-panel').forEach((p) => {
          p.classList.toggle('active', p.id === `admin-panel-${tab.dataset.adminTab}`);
        });
      });
    });

    // Attendance form
    document.getElementById('attendance-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const student = document.getElementById('att-student').value;
      if (!student) {
        showToast('Cadastre um aluno primeiro.');
        return;
      }
      state.attendance.unshift({
        id: uid('att'),
        student,
        date: document.getElementById('att-date').value,
        time: document.getElementById('att-time').value,
        status: document.getElementById('att-status').value,
        obs: document.getElementById('att-obs').value.trim()
      });
      window.savePrismaState(state);
      refreshAdminTables();
      document.getElementById('att-obs').value = '';
      showToast('Chamada registrada!');
    });

    // Manual Student Add
    document.getElementById('btn-toggle-add-student').addEventListener('click', () => {
      document.getElementById('manual-student-form').classList.toggle('hidden');
    });

    document.getElementById('manual-student-form').addEventListener('submit', (e) => {
      e.preventDefault();
      state.students.unshift({
        id: uid('stu'),
        nome: document.getElementById('ms-nome').value.trim(),
        serie: document.getElementById('ms-serie').value.trim(),
        etapa: document.getElementById('ms-etapa').value,
        disciplina: 'Combinado na secretaria',
        modelo: 'Manual',
        agenda: 'Combinado diretamente',
        valor: formatBRL(document.getElementById('ms-valor').value),
        responsavel: document.getElementById('ms-resp').value.trim(),
        whatsapp: document.getElementById('ms-whats').value.trim()
      });
      window.savePrismaState(state);
      e.target.reset();
      e.target.classList.add('hidden');
      refreshAdminTables();
      showToast('Aluno adicionado!');
    });

    // Daily Payment
    document.getElementById('daily-payment-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const student = document.getElementById('dp-student').value;
      if (!student) {
        showToast('Selecione um aluno.');
        return;
      }
      const hours = Number(document.getElementById('dp-hours').value);
      const rate = Number(document.getElementById('dp-rate').value);
      state.payments.unshift({
        id: uid('pay'),
        date: document.getElementById('dp-date').value,
        student,
        weekday: document.getElementById('dp-weekday').value,
        hours,
        rate,
        total: hours * rate
      });
      window.savePrismaState(state);
      refreshAdminTables();
      showToast('Pagamento lançado!');
    });

    // Add Content
    document.getElementById('add-content-form').addEventListener('submit', (e) => {
      e.preventDefault();
      state.contents.unshift({
        id: uid('cnt'),
        title: document.getElementById('cnt-titulo').value.trim(),
        tipo: document.getElementById('cnt-tipo').value,
        disciplina: document.getElementById('cnt-disciplina').value,
        serie: document.getElementById('cnt-serie').value,
        desc: document.getElementById('cnt-desc').value.trim(),
        link: document.getElementById('cnt-link').value.trim()
      });
      window.savePrismaState(state);
      e.target.reset();
      refreshAdminTables();
      renderContents();
      showToast('Material publicado na página de Conteúdos!');
    });

    // Pix Config
    document.getElementById('pix-config-form').addEventListener('submit', (e) => {
      e.preventDefault();
      state.pix.tipo = document.getElementById('cfg-pix-tipo').value;
      state.pix.chave = document.getElementById('cfg-pix-chave').value.trim();
      state.pix.titular = document.getElementById('cfg-pix-titular').value.trim();
      state.site.whatsapp = document.getElementById('cfg-whatsapp').value.trim();
      window.savePrismaState(state);
      updateWizardPixDisplay();
      showToast('Chave Pix e WhatsApp atualizados!');
    });

    // Pricing Config
    document.getElementById('pricing-config-form').addEventListener('submit', (e) => {
      e.preventDefault();
      state.pricing.horaAula = Number(document.getElementById('cfg-hora').value);
      state.pricing.geoPct = Number(document.getElementById('cfg-geo-pct').value);
      state.pricing.fund3m = Number(document.getElementById('cfg-fund-3m').value);
      state.pricing.fundPos = Number(document.getElementById('cfg-fund-pos').value);
      state.pricing.em3m = Number(document.getElementById('cfg-em-3m').value);
      state.pricing.emPos = Number(document.getElementById('cfg-em-pos').value);
      state.pricing.vest3m = Number(document.getElementById('cfg-vest-3m').value);
      state.pricing.vestPos = Number(document.getElementById('cfg-vest-pos').value);
      window.savePrismaState(state);
      renderSiteTexts();
      renderPricingOverview();
      showToast('Valores e reajuste aplicados!');
    });

    // Site Text Config + Emblem upload
    let pendingEmblem = null;
    document.getElementById('cfg-emblem-upload').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        pendingEmblem = reader.result;
      };
      reader.readAsDataURL(file);
    });

    document.getElementById('site-text-form').addEventListener('submit', (e) => {
      e.preventDefault();
      state.site.name = document.getElementById('cfg-site-name').value.trim();
      state.site.slogan = document.getElementById('cfg-site-slogan').value.trim();
      state.site.heroKicker = document.getElementById('cfg-hero-kicker').value.trim();
      state.site.heroTitle = document.getElementById('cfg-hero-title').value.trim();
      state.site.heroDesc = document.getElementById('cfg-hero-desc').value.trim();
      state.site.emblemQuote = document.getElementById('cfg-emblem-quote').value.trim();
      state.site.monitorsLead = document.getElementById('cfg-monitors-lead').value.trim();
      if (pendingEmblem) {
        state.site.emblemPhoto = pendingEmblem;
        pendingEmblem = null;
      }
      const newPin = document.getElementById('cfg-new-pin').value.trim();
      if (newPin && activeMonitorProfile) {
        activeMonitorProfile.pin = newPin;
      } else if (newPin) {
        state.site.adminPin = newPin;
      }
      window.savePrismaState(state);
      renderSiteTexts();
      document.getElementById('cfg-new-pin').value = '';
      showToast('Configurações do site atualizadas!');
    });

    // Add New Monitor
    let newMonPhoto = null;
    document.getElementById('btn-toggle-add-monitor').addEventListener('click', () => {
      document.getElementById('add-monitor-form').classList.toggle('hidden');
    });

    document.getElementById('new-mon-photo').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        newMonPhoto = reader.result;
      };
      reader.readAsDataURL(file);
    });

    document.getElementById('add-monitor-form').addEventListener('submit', (e) => {
      e.preventDefault();
      state.monitors.push({
        id: uid('mon'),
        name: document.getElementById('new-mon-name').value.trim(),
        age: Number(document.getElementById('new-mon-age').value),
        role: document.getElementById('new-mon-role').value.trim(),
        photo: newMonPhoto || 'assets/logo-black.jpg',
        bio: document.getElementById('new-mon-bio').value.trim()
      });
      newMonPhoto = null;
      window.savePrismaState(state);
      e.target.reset();
      e.target.classList.add('hidden');
      renderMonitors();
      renderMonitorsEditor();
      showToast('Novo monitor adicionado à apresentação!');
    });

    // Add Discipline
    document.getElementById('add-discipline-form').addEventListener('submit', (e) => {
      e.preventDefault();
      state.disciplines.push({
        id: uid('disc'),
        name: document.getElementById('new-disc-name').value.trim(),
        monitor: document.getElementById('new-disc-monitor').value.trim(),
        modality: document.getElementById('new-disc-modality').value.trim(),
        hasGeo: document.getElementById('new-disc-geo').value === 'true',
        desc: document.getElementById('new-disc-desc').value.trim()
      });
      window.savePrismaState(state);
      e.target.reset();
      renderAdminDisciplines();
      renderWizardDisciplines();
      showToast('Nova disciplina adicionada à matrícula!');
    });

    // Horários Config
    document.getElementById('horarios-config-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const raw = document.getElementById('cfg-horarios').value;
      const list = raw.split(',').map((s) => s.trim()).filter(Boolean);
      if (list.length === 0) {
        showToast('Informe pelo menos um horário.');
        return;
      }
      state.horarios = list;
      window.savePrismaState(state);
      renderWizardHorarios();
      showToast('Horários atualizados!');
    });

    // Export Backup & Reset
    document.getElementById('btn-export-backup').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `backup-prisma-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Backup exportado!');
    });

    document.getElementById('btn-reset-defaults').addEventListener('click', () => {
      state = structuredClone(window.PRISMA_DEFAULT_STATE);
      window.savePrismaState(state);
      renderSiteTexts();
      renderMonitors();
      renderPricingOverview();
      renderContents();
      renderWizardDisciplines();
      renderWizardHorarios();
      refreshAdminTables();
      populateAdminConfigs();
      showToast('Configurações restauradas para o padrão!');
    });
  }

  // ==================== BOOTSTRAP ====================
  document.addEventListener('DOMContentLoaded', () => {
    initIntro();
    initNavigation();
    renderSiteTexts();
    renderMonitors();
    renderPricingOverview();
    initContentFilters();
    renderContents();
    initWizard();
    initAdmin();
  });
})();
