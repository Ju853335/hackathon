 // Date display
  document.getElementById('today-date').textContent = new Date().toLocaleDateString('en-US', { weekday:'long', year:'numeric', month:'long', day:'numeric' });

  // Navigation
  function showSection(id) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    event.currentTarget.classList.add('active');
  }

  // Data
  let patients = [], appointments = [], prescriptions = [];

  // Patients
  document.getElementById('addPatientForm').addEventListener('submit', e => {
    e.preventDefault();
    const patient = {
      id: Date.now(),
      name: document.getElementById('patientName').value,
      age: document.getElementById('patientAge').value,
      gender: document.getElementById('patientGender').value
    };
    patients.push(patient);
    renderPatients();
    updateDashboard();
    e.target.reset();
  });

  function renderPatients() {
    const list = document.getElementById('patientList');
    document.getElementById('patient-count-badge').textContent = `${patients.length} patient${patients.length !== 1 ? 's' : ''}`;
    if (!patients.length) {
      list.innerHTML = '<li style="padding:48px 24px; text-align:center; color:var(--muted); list-style:none; border:none;"><div style="font-size:1.5rem; margin-bottom:8px; opacity:0.4">👤</div>No patients registered</li>';
      return;
    }
    list.innerHTML = patients.map(p => `
      <li>
        <div style="flex:1">
          <div style="font-weight:600">${p.name}</div>
          <div style="color:var(--muted); font-size:0.78rem">${p.age} yrs &nbsp;·&nbsp; ${p.gender}</div>
        </div>
        <span class="badge" style="background:var(--sage-light);color:var(--sage)">Active</span>
      </li>`).join('');
  }

  // Appointments
  document.getElementById('addAppointmentForm').addEventListener('submit', e => {
    e.preventDefault();
    const appt = {
      id: Date.now(),
      patient: document.getElementById('apptPatient').value,
      date: document.getElementById('apptDate').value,
      status: document.getElementById('apptStatus').value
    };
    appointments.push(appt);
    renderAppointments();
    updateDashboard();
    e.target.reset();
  });

  function renderAppointments() {
    const list = document.getElementById('appointmentList');
    document.getElementById('appt-count-badge').textContent = `${appointments.length} total`;
    if (!appointments.length) {
      list.innerHTML = '<li style="padding:48px 24px; text-align:center; color:var(--muted); list-style:none; border:none;"><div style="font-size:1.5rem; margin-bottom:8px; opacity:0.4">📅</div>No appointments booked</li>';
      return;
    }
    list.innerHTML = appointments.map(a => {
      const badgeClass = a.status === 'Scheduled' ? 'badge-scheduled' : a.status === 'Completed' ? 'badge-completed' : 'badge-cancelled';
      const formatted = a.date ? new Date(a.date).toLocaleString('en-US', { month:'short', day:'numeric', hour:'2-digit', minute:'2-digit' }) : '—';
      return `<li>
        <div style="flex:1">
          <div style="font-weight:600">${a.patient}</div>
          <div style="color:var(--muted); font-size:0.78rem">${formatted}</div>
        </div>
        <span class="badge ${badgeClass}">${a.status}</span>
      </li>`;
    }).join('');
  }

  // Prescriptions
  document.getElementById('addPrescriptionForm').addEventListener('submit', e => {
    e.preventDefault();
    const presc = {
      id: Date.now(),
      patient: document.getElementById('prescPatient').value,
      medicines: document.getElementById('medicines').value,
      dosage: document.getElementById('dosage').value,
      notes: document.getElementById('notes').value
    };
    prescriptions.push(presc);
    renderPrescriptions();
    updateDashboard();
    e.target.reset();
  });

  function renderPrescriptions() {
    const list = document.getElementById('prescriptionList');
    document.getElementById('presc-count-badge').textContent = `${prescriptions.length} issued`;
    if (!prescriptions.length) {
      list.innerHTML = '<li style="padding:48px 24px; text-align:center; color:var(--muted); list-style:none; border:none;"><div style="font-size:1.5rem; margin-bottom:8px; opacity:0.4">💊</div>No prescriptions issued</li>';
      return;
    }
    list.innerHTML = prescriptions.map(p => `
      <li>
        <div style="flex:1">
          <div style="font-weight:600">${p.patient}</div>
          <div style="color:var(--muted); font-size:0.78rem">${p.medicines} &nbsp;·&nbsp; ${p.dosage}</div>
          ${p.notes ? `<div style="color:var(--muted); font-size:0.75rem; margin-top:2px; font-style:italic">${p.notes}</div>` : ''}
        </div>
        <span class="badge" style="background:var(--gold-light);color:var(--gold)">Rx</span>
      </li>`).join('');
  }

  // Dashboard
  function updateDashboard() {
    document.getElementById('totalPatients').textContent = patients.length;
    document.getElementById('monthlyAppointments').textContent = appointments.length;
    document.getElementById('revenue').textContent = (appointments.length * 50).toLocaleString();
    document.getElementById('commonDiagnosis').textContent = prescriptions.length > 0 ? 'Flu' : 'N/A';

    // Badges
    document.getElementById('dash-patient-count').textContent = `${patients.length} record${patients.length !== 1 ? 's' : ''}`;
    document.getElementById('dash-appt-count').textContent = `${appointments.filter(a=>a.status==='Scheduled').length} scheduled`;

    // Recent patients
    const dp = document.getElementById('dash-patients');
    const dpe = document.getElementById('dash-patients-empty');
    if (!patients.length) { dp.innerHTML = ''; dpe.style.display='block'; }
    else {
      dpe.style.display = 'none';
      dp.innerHTML = patients.slice(-5).reverse().map(p => `
        <li class="activity-item">
          <span class="activity-dot red"></span>
          <div class="activity-info">
            <div class="activity-name">${p.name}</div>
            <div class="activity-meta">${p.age} yrs · ${p.gender}</div>
          </div>
        </li>`).join('');
    }

    // Recent appointments
    const da = document.getElementById('dash-appointments');
    const dae = document.getElementById('dash-appts-empty');
    if (!appointments.length) { da.innerHTML = ''; dae.style.display='block'; }
    else {
      dae.style.display = 'none';
      da.innerHTML = appointments.slice(-5).reverse().map(a => {
        const formatted = a.date ? new Date(a.date).toLocaleString('en-US', {month:'short', day:'numeric', hour:'2-digit', minute:'2-digit'}) : '—';
        const badgeClass = a.status === 'Scheduled' ? 'badge-scheduled' : a.status === 'Completed' ? 'badge-completed' : 'badge-cancelled';
        return `<li class="activity-item">
          <span class="activity-dot sage"></span>
          <div class="activity-info">
            <div class="activity-name">${a.patient}</div>
            <div class="activity-meta">${formatted}</div>
          </div>
          <span class="badge ${badgeClass}">${a.status}</span>
        </li>`;
      }).join('');
    }
  }