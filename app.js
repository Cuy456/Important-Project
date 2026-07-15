/* ==========================================================================
   MEDIYA - LÓGICA DE APLICACIÓN Y BASE DE DATOS TURSO/LOCAL
   ========================================================================== */

// --- ESTADO GLOBAL ---
let currentUser = null;
let selectedDoctor = null;
let selectedDate = null;      // Objeto { year, month, day, dateString }
let selectedTime = null;
let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();
let allDoctors = [];

// Configuración de la base de datos (con valores por defecto)
let dbConfig = {
  url: 'https://datos-del-registro-cafeconredbull.aws-us-east-2.turso.io',
  token: '',
  isDemo: true
};

// Cargar configuración guardada de la Base de Datos
const savedConfig = localStorage.getItem('medi_db_config');
if (savedConfig) {
  try {
    dbConfig = JSON.parse(savedConfig);
  } catch (e) {
    console.error('Error al cargar config de DB', e);
  }
}

// Cargar sesión persistente si existe
const savedUser = localStorage.getItem('medi_current_user');
if (savedUser) {
  try {
    currentUser = JSON.parse(savedUser);
  } catch (e) {
    console.error('Error al restaurar sesión', e);
  }
}

// --- SIMULADOR DE BASE DE DATOS LOCAL (LOCALSTORAGE FALLBACK) ---
const localDb = {
  get: (table) => {
    const data = localStorage.getItem(`medi_db_${table}`);
    return data ? JSON.parse(data) : [];
  },
  set: (table, data) => {
    localStorage.setItem(`medi_db_${table}`, JSON.stringify(data));
  },
  insert: (table, row) => {
    const data = localDb.get(table);
    // Asignar ID autoincremental
    const maxId = data.reduce((max, item) => (item.id > max ? item.id : max), 0);
    const newRow = { id: maxId + 1, ...row };
    data.push(newRow);
    localDb.set(table, data);
    return { affected_row_count: 1, last_insert_rowid: newRow.id };
  },
  initDefaults: () => {
    // Si no existen 16 doctores (2 por especialidad), inicializarlos/actualizarlos
    const currentDocs = localDb.get('doctors');
    if (!localStorage.getItem('medi_db_doctors') || currentDocs.length !== 16) {
      const defaultDoctors = [
        // Medicina General
        { id: 1, name: 'Hector Ortecho', specialty: 'Medicina General', cmp: 'CMP 088891', rating: 5.0, reviews: 316, avatar: 'HO', bio: 'Médico cirujano especializado en medicina general, prevención de la salud y seguimiento de patologías agudas y crónicas.' },
        { id: 2, name: 'Rodrigo Viccina', specialty: 'Medicina General', cmp: 'CMP 101602', rating: 4.8, reviews: 71, avatar: 'RV', bio: 'Profesional dedicado al cuidado integral del paciente. Experto en diagnóstico oportuno y control preventivo.' },
        // Pediatría
        { id: 3, name: 'Carlos Mendoza', specialty: 'Pediatría', cmp: 'CMP 072341', rating: 5.0, reviews: 210, avatar: 'CM', bio: 'Pediatra con más de 15 años de experiencia en atención infantil, vacunación y desarrollo psicomotor.' },
        { id: 4, name: 'Ana Torres Rivas', specialty: 'Pediatría', cmp: 'CMP 091234 | RNE 31200', rating: 4.9, reviews: 182, avatar: 'AT', bio: 'Especialista en pediatría neonatal y enfermedades infantiles infecciosas. Atención cálida y personalizada.' },
        // Ginecología
        { id: 5, name: 'Lucía Vargas Chávez', specialty: 'Ginecología', cmp: 'CMP 083421 | RNE 42100', rating: 5.0, reviews: 295, avatar: 'LV', bio: 'Ginecóloga-obstetra especializada en salud reproductiva femenina, control prenatal y colposcopía.' },
        { id: 6, name: 'Carmen Flores Díaz', specialty: 'Ginecología', cmp: 'CMP 079812 | RNE 38910', rating: 4.9, reviews: 154, avatar: 'CF', bio: 'Especialista en endocrinología ginecológica, menopausia y fertilidad. Enfoque integral y preventivo.' },
        // Cardiología
        { id: 7, name: 'Eduardo Salcedo', specialty: 'Cardiología', cmp: 'CMP 062341 | RNE 21004', rating: 4.9, reviews: 340, avatar: 'ES', bio: 'Cardiólogo clínico experto en prevención cardiovascular, ecocardiografía y tratamiento de hipertensión arterial.' },
        { id: 8, name: 'Pilar Navarro Ríos', specialty: 'Cardiología', cmp: 'CMP 074523 | RNE 29803', rating: 5.0, reviews: 198, avatar: 'PN', bio: 'Especialista en insuficiencia cardíaca, arritmias y rehabilitación cardíaca. Atención humanizada.' },
        // Dermatología
        { id: 9, name: 'Elena Gomez', specialty: 'Dermatología', cmp: 'CMP 094321 | RNE 44521', rating: 5.0, reviews: 240, avatar: 'EG', bio: 'Especialista en dermatología clínica y estética, detección precoz de cáncer de piel, acné y dermatitis.' },
        { id: 10, name: 'Jorge Castillo Vera', specialty: 'Dermatología', cmp: 'CMP 088102 | RNE 40231', rating: 4.8, reviews: 167, avatar: 'JC', bio: 'Dermatólogo con experiencia en urticaria, psoriasis y dermatoscopia. Consultas de diagnóstico digital.' },
        // Psicología
        { id: 11, name: 'Valentina Cruz Soto', specialty: 'Psicología', cmp: 'CPsP 12341', rating: 5.0, reviews: 312, avatar: 'VC', bio: 'Psicóloga clínica especializada en terapia cognitivo-conductual, ansiedad, depresión y trauma.' },
        { id: 12, name: 'Roberto Paz Huanca', specialty: 'Psicología', cmp: 'CPsP 09872', rating: 4.9, reviews: 201, avatar: 'RP', bio: 'Experto en salud mental, manejo del estrés, psicología familiar y terapia de pareja.' },
        // Nutrición
        { id: 13, name: 'Sofía Medina Lara', specialty: 'Nutrición', cmp: 'CNP 8431', rating: 5.0, reviews: 278, avatar: 'SM', bio: 'Nutricionista clínica experta en planes alimenticios personalizados, diabetes, obesidad y alimentación infantil.' },
        { id: 14, name: 'Diego Romero Quispe', specialty: 'Nutrición', cmp: 'CNP 7219', rating: 4.8, reviews: 134, avatar: 'DR', bio: 'Especialista en nutrición deportiva, control de peso y enfermedades metabólicas. Seguimiento virtual completo.' },
        // Medicina Interna
        { id: 15, name: 'Álvaro Huanca Mamani', specialty: 'Medicina Interna', cmp: 'CMP 051823 | RNE 18420', rating: 5.0, reviews: 389, avatar: 'AH', bio: 'Internista con amplia trayectoria en enfermedades sistémicas complejas, diagnóstico diferencial y polifarmacia.' },
        { id: 16, name: 'Teresa Ríos Apaza', specialty: 'Medicina Interna', cmp: 'CMP 067341 | RNE 25103', rating: 4.9, reviews: 220, avatar: 'TR', bio: 'Especialista en enfermedades autoinmunes, reumatología e infecciología. Atención integral y empática.' },
      ];
      localDb.set('doctors', defaultDoctors);
    }
    if (!localStorage.getItem('medi_db_users')) {
      localDb.set('users', []);
    }
    if (!localStorage.getItem('medi_db_appointments')) {
      localDb.set('appointments', []);
    }
    if (!localStorage.getItem('medi_db_prescriptions')) {
      localDb.set('prescriptions', []);
    }
  }
};

// --- MOTOR DE CONSULTAS SQL (TURSO DIRECT HTTP + LOCAL BACKUP) ---

// Limpiar y formatear la URL de Turso para fetch HTTP
function getCleanTursoUrl(rawUrl) {
  if (!rawUrl) return '';
  let url = rawUrl.trim();
  if (url.startsWith('libsql://')) {
    url = url.replace('libsql://', 'https://');
  }
  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    url = 'https://' + url;
  }
  // Quitar barra diagonal al final
  if (url.endsWith('/')) {
    url = url.slice(0, -1);
  }
  return url;
}

// Ejecutar consulta SQL
async function executeSql(sql, args = []) {
  logDebug(`SQL: ${sql} | Args: ${JSON.stringify(args)}`);

  // --- MODO DEMO LOCAL ---
  if (dbConfig.isDemo) {
    localDb.initDefaults();
    return simulateSqlOnLocalStorage(sql, args);
  }

  // --- MODO REMOTO TURSO (HTTP PIPELINE) ---
  const endpoint = getCleanTursoUrl(dbConfig.url) + '/v2/pipeline';
  
  // Mapeo de argumentos al formato Hrana/Turso
  const formattedArgs = args.map(arg => {
    if (arg === null || arg === undefined) {
      return { type: 'null' };
    }
    if (typeof arg === 'number') {
      return { type: 'integer', value: String(Math.floor(arg)) };
    }
    return { type: 'text', value: String(arg) };
  });

  const payload = {
    requests: [
      {
        type: 'execute',
        stmt: {
          sql: sql,
          args: formattedArgs
        }
      },
      {
        type: 'close'
      }
    ]
  };

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${dbConfig.token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`HTTP Error ${response.status}: ${errorText}`);
    }

    const data = await response.json();
    
    if (data.errors && data.errors.length > 0) {
      throw new Error(data.errors[0].message || 'Error en ejecución de Turso');
    }

    const executeResult = data.results[0];
    if (executeResult.type === 'error') {
      throw new Error(executeResult.error.message || 'Error de base de datos');
    }

    return mapTursoResult(executeResult);

  } catch (err) {
    logDebug(`ERROR TURSO: ${err.message}`, true);
    showToast(`Error de base de datos: ${err.message}. Revisa la configuración.`, 'error');
    throw err;
  }
}

// Convertir respuesta Hrana de Turso en array de objetos amigables
function mapTursoResult(hranaResult) {
  if (!hranaResult || hranaResult.type !== 'execute' || !hranaResult.result) {
    return { rows: [], affected_row_count: 0, last_insert_rowid: null };
  }
  
  const { cols, rows, affected_row_count, last_insert_rowid } = hranaResult.result;
  
  if (!cols || !rows) {
    return { rows: [], affected_row_count: affected_row_count || 0, last_insert_rowid: last_insert_rowid || null };
  }

  const mappedRows = rows.map(row => {
    const item = {};
    cols.forEach((col, index) => {
      const valObj = row[index];
      item[col.name] = valObj ? valObj.value : null;
    });
    return item;
  });

  return {
    rows: mappedRows,
    affected_row_count: affected_row_count || 0,
    last_insert_rowid: last_insert_rowid || null
  };
}

// Simulador muy básico de SQL sobre LocalStorage para el modo Demo
function simulateSqlOnLocalStorage(sql, args) {
  const sqlClean = sql.replace(/\s+/g, ' ').trim().toLowerCase();
  
  // 1. SELECT DOCTORS
  if (sqlClean.startsWith('select * from doctors')) {
    return { rows: localDb.get('doctors'), affected_row_count: 0 };
  }

  // 1b. SELECT DOCTORS BY ID (For Detail Consultation)
  if (sqlClean.startsWith('select a.*, d.name as doctor_name, d.specialty as doctor_specialty, d.cmp as doctor_cmp, d.avatar as doctor_avatar')) {
    const appointments = localDb.get('appointments');
    const doctors = localDb.get('doctors');
    const app_id = args[0];

    const app = appointments.find(a => a.id === Number(app_id));
    if (!app) return { rows: [], affected_row_count: 0 };

    const doc = doctors.find(d => d.id === app.doctor_id);
    return {
      rows: [{
        ...app,
        doctor_name: doc ? doc.name : 'Médico',
        doctor_specialty: doc ? doc.specialty : 'General',
        doctor_cmp: doc ? doc.cmp : 'CMP 100000',
        doctor_avatar: doc ? doc.avatar : 'M'
      }],
      affected_row_count: 0
    };
  }

  // 2. SELECT USERS BY EMAIL
  if (sqlClean.startsWith('select * from users where email = ?')) {
    const users = localDb.get('users');
    const matched = users.filter(u => u.email === args[0]);
    return { rows: matched, affected_row_count: 0 };
  }

  // 3. SELECT USERS BY EMAIL AND PASSWORD
  if (sqlClean.startsWith('select * from users where email = ? and password = ?')) {
    const users = localDb.get('users');
    const matched = users.filter(u => u.email === args[0] && u.password === args[1]);
    return { rows: matched, affected_row_count: 0 };
  }

  // 3b. SELECT USERS BY ID
  if (sqlClean.startsWith('select * from users where id = ?')) {
    const users = localDb.get('users');
    const matched = users.filter(u => u.id === Number(args[0]));
    return { rows: matched, affected_row_count: 0 };
  }

  // 3c. SELECT USERS BY EMAIL AND NOT ID (for edit account email unique validation)
  if (sqlClean.startsWith('select * from users where email = ? and id != ?')) {
    const users = localDb.get('users');
    const matched = users.filter(u => u.email === args[0] && u.id !== Number(args[1]));
    return { rows: matched, affected_row_count: 0 };
  }

  // 4. INSERT INTO USERS
  if (sqlClean.startsWith('insert into users')) {
    const [name, age, dni, email, phone, password] = args;
    const res = localDb.insert('users', { name, age: Number(age), dni, email, phone, password, terms_accepted: 1 });
    return res;
  }

  // 5. UPDATE USERS (Manejar Cuenta)
  if (sqlClean.startsWith('update users')) {
    const users = localDb.get('users');
    if (args.length === 3) {
      // UPDATE users SET email = ?, phone = ? WHERE id = ?
      const [email, phone, id] = args;
      const idx = users.findIndex(u => u.id === Number(id));
      if (idx !== -1) {
        users[idx].email = email;
        users[idx].phone = phone;
        localDb.set('users', users);
        return { affected_row_count: 1 };
      }
    } else if (args.length === 4) {
      // UPDATE users SET email = ?, phone = ?, password = ? WHERE id = ?
      const [email, phone, password, id] = args;
      const idx = users.findIndex(u => u.id === Number(id));
      if (idx !== -1) {
        users[idx].email = email;
        users[idx].phone = phone;
        users[idx].password = password;
        localDb.set('users', users);
        return { affected_row_count: 1 };
      }
    }
    return { affected_row_count: 0 };
  }

  // 6. INSERT INTO APPOINTMENTS
  if (sqlClean.startsWith('insert into appointments')) {
    const [user_id, doctor_id, date, time] = args;
    const res = localDb.insert('appointments', { user_id: Number(user_id), doctor_id: Number(doctor_id), date, time });
    return res;
  }

  // 7. SELECT APPOINTMENTS JOIN DOCTORS
  if (sqlClean.startsWith('select a.*, d.name as doctor_name, d.specialty as doctor_specialty')) {
    const appointments = localDb.get('appointments');
    const doctors = localDb.get('doctors');
    const user_id = args[0];

    const joined = appointments
      .filter(a => a.user_id === Number(user_id))
      .map(a => {
        const doc = doctors.find(d => d.id === a.doctor_id) || {};
        return {
          ...a,
          doctor_name: doc.name || 'Médico',
          doctor_specialty: doc.specialty || 'General',
          avatar: doc.avatar || 'M'
        };
      })
      .sort((a, b) => b.id - a.id); // Más reciente primero

    return { rows: joined, affected_row_count: 0 };
  }

  // 8. SELECT PRESCRIPTIONS
  if (sqlClean.startsWith('select * from prescriptions where user_id = ?')) {
    const prescriptions = localDb.get('prescriptions');
    const matched = prescriptions.filter(p => p.user_id === Number(args[0]));
    return { rows: matched, affected_row_count: 0 };
  }

  // 8b. INSERT INTO PRESCRIPTIONS
  if (sqlClean.startsWith('insert into prescriptions')) {
    const [user_id, doctor_name, date, medicine_name, dosage, frequency, instructions] = args;
    const res = localDb.insert('prescriptions', {
      user_id: Number(user_id),
      doctor_name,
      date,
      medicine_name,
      dosage,
      frequency,
      instructions
    });
    return res;
  }

  // Consultas de inicialización de tablas (simplemente las ignoramos en demo)
  if (sqlClean.startsWith('create table') || sqlClean.startsWith('insert or ignore')) {
    return { rows: [], affected_row_count: 0 };
  }

  return { rows: [], affected_row_count: 0 };
}

// Imprimir registros de debug en la pantalla de base de datos
function logDebug(message, isError = false) {
  const container = document.getElementById('db-debug-output');
  if (!container) return;
  const time = new Date().toLocaleTimeString();
  const line = `[${time}] ${isError ? '❌ ' : ''}${message}\n`;
  container.textContent += line;
  container.scrollTop = container.scrollHeight;
}

// Inicializar tablas en Turso Cloud o local
async function initializeRemoteTables() {
  logDebug('Iniciando creación de tablas...');
  document.getElementById('btn-init-tables').disabled = true;
  
  try {
    // 1. Tabla Usuarios
    await executeSql(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT, 
        name TEXT NOT NULL, 
        age INTEGER, 
        dni TEXT, 
        email TEXT UNIQUE, 
        phone TEXT, 
        password TEXT, 
        terms_accepted INTEGER
      );
    `);
    
    // 2. Tabla Doctores (Con soporte para cmp y reviews)
    await executeSql(`
      CREATE TABLE IF NOT EXISTS doctors (
        id INTEGER PRIMARY KEY AUTOINCREMENT, 
        name TEXT NOT NULL, 
        specialty TEXT, 
        cmp TEXT,
        rating REAL, 
        reviews INTEGER,
        avatar TEXT, 
        bio TEXT
      );
    `);

    // 3. Tabla Citas
    await executeSql(`
      CREATE TABLE IF NOT EXISTS appointments (
        id INTEGER PRIMARY KEY AUTOINCREMENT, 
        user_id INTEGER, 
        doctor_id INTEGER, 
        date TEXT, 
        time TEXT
      );
    `);

    // 4. Tabla Medicamentos
    await executeSql(`
      CREATE TABLE IF NOT EXISTS prescriptions (
        id INTEGER PRIMARY KEY AUTOINCREMENT, 
        user_id INTEGER, 
        doctor_name TEXT, 
        date TEXT, 
        medicine_name TEXT, 
        dosage TEXT, 
        frequency TEXT, 
        instructions TEXT
      );
    `);

    logDebug('Tablas creadas con éxito.');

    // Verificar si hay doctores. Si no son exactamente 16 (2 por especialidad), limpiar y re-sembrar.
    const checkDocs = await executeSql('SELECT COUNT(*) as count FROM doctors');
    const docCount = (checkDocs.rows && checkDocs.rows[0]) ? checkDocs.rows[0].count : 0;
    
    if (docCount !== 16) {
      logDebug(`Sembrando o actualizando catálogo a 16 médicos (detectados: ${docCount})...`);
      await executeSql('DELETE FROM doctors');

      const defaultDocs = [
        // Medicina General
        ['Hector Ortecho', 'Medicina General', 'CMP 088891', 5.0, 316, 'HO', 'Médico cirujano especializado en medicina general, prevención de la salud y seguimiento de patologías agudas y crónicas.'],
        ['Rodrigo Viccina', 'Medicina General', 'CMP 101602', 4.8, 71, 'RV', 'Profesional dedicado al cuidado integral del paciente. Experto en diagnóstico oportuno y control preventivo.'],
        // Pediatría
        ['Carlos Mendoza', 'Pediatría', 'CMP 072341', 5.0, 210, 'CM', 'Pediatra con más de 15 años de experiencia en atención infantil, vacunación y desarrollo psicomotor.'],
        ['Ana Torres Rivas', 'Pediatría', 'CMP 091234 | RNE 31200', 4.9, 182, 'AT', 'Especialista en pediatría neonatal y enfermedades infantiles infecciosas. Atención cálida y personalizada.'],
        // Ginecología
        ['Lucía Vargas Chávez', 'Ginecología', 'CMP 083421 | RNE 42100', 5.0, 295, 'LV', 'Ginecóloga-obstetra especializada en salud reproductiva femenina, control prenatal y colposcopía.'],
        ['Carmen Flores Díaz', 'Ginecología', 'CMP 079812 | RNE 38910', 4.9, 154, 'CF', 'Especialista en endocrinología ginecológica, menopausia y fertilidad. Enfoque integral y preventivo.'],
        // Cardiología
        ['Eduardo Salcedo', 'Cardiología', 'CMP 062341 | RNE 21004', 4.9, 340, 'ES', 'Cardiólogo clínico experto en prevención cardiovascular, ecocardiografía y tratamiento de hipertensión arterial.'],
        ['Pilar Navarro Ríos', 'Cardiología', 'CMP 074523 | RNE 29803', 5.0, 198, 'PN', 'Especialista en insuficiencia cardíaca, arritmias y rehabilitación cardíaca. Atención humanizada.'],
        // Dermatología
        ['Elena Gomez', 'Dermatología', 'CMP 094321 | RNE 44521', 5.0, 240, 'EG', 'Especialista en dermatología clínica y estética, detección precoz de cáncer de piel, acné y dermatitis.'],
        ['Jorge Castillo Vera', 'Dermatología', 'CMP 088102 | RNE 40231', 4.8, 167, 'JC', 'Dermatólogo con experiencia en urticaria, psoriasis y dermatoscopia. Consultas de diagnóstico digital.'],
        // Psicología
        ['Valentina Cruz Soto', 'Psicología', 'CPsP 12341', 5.0, 312, 'VC', 'Psicóloga clínica especializada en terapia cognitivo-conductual, ansiedad, depresión y trauma.'],
        ['Roberto Paz Huanca', 'Psicología', 'CPsP 09872', 4.9, 201, 'RP', 'Experto en salud mental, manejo del estrés, psicología familiar y terapia de pareja.'],
        // Nutrición
        ['Sofía Medina Lara', 'Nutrición', 'CNP 8431', 5.0, 278, 'SM', 'Nutricionista clínica experta en planes alimenticios personalizados, diabetes, obesidad y alimentación infantil.'],
        ['Diego Romero Quispe', 'Nutrición', 'CNP 7219', 4.8, 134, 'DR', 'Especialista en nutrición deportiva, control de peso y enfermedades metabólicas. Seguimiento virtual completo.'],
        // Medicina Interna
        ['Álvaro Huanca Mamani', 'Medicina Interna', 'CMP 051823 | RNE 18420', 5.0, 389, 'AH', 'Internista con amplia trayectoria en enfermedades sistémicas complejas, diagnóstico diferencial y polifarmacia.'],
        ['Teresa Ríos Apaza', 'Medicina Interna', 'CMP 067341 | RNE 25103', 4.9, 220, 'TR', 'Especialista en enfermedades autoinmunes, reumatología e infecciología. Atención integral y empática.'],
      ];

      
      for (const doc of defaultDocs) {
        await executeSql(
          'INSERT INTO doctors (name, specialty, cmp, rating, reviews, avatar, bio) VALUES (?, ?, ?, ?, ?, ?, ?)',
          doc
        );
      }
      logDebug('Médicos sembrados exitosamente.');
    }

    showToast('Base de datos inicializada correctamente', 'success');
  } catch (err) {
    logDebug(`Fallo de inicialización: ${err.message}`, true);
    showToast(`Error al inicializar tablas: ${err.message}`, 'error');
  } finally {
    document.getElementById('btn-init-tables').disabled = false;
  }
}

// Sembrar recetas de prueba para un usuario recién registrado
async function seedUserPrescriptions(userId) {
  try {
    const today = new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
    
    // Receta 1: Paracetamol
    await executeSql(
      `INSERT INTO prescriptions (user_id, doctor_name, date, medicine_name, dosage, frequency, instructions) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [userId, 'Rodrigo Viccina', today, 'Paracetamol 500mg', '1 Tableta', 'Cada 8 horas', 'Tomar después de las comidas si presenta fiebre o malestar. No exceder de 3 gramos al día.']
    );

    // Receta 2: Loratadina
    await executeSql(
      `INSERT INTO prescriptions (user_id, doctor_name, date, medicine_name, dosage, frequency, instructions) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [userId, 'Elena Gomez', today, 'Loratadina 10mg', '1 Tableta', 'Cada 24 horas', 'Tomar preferiblemente por las noches antes de acostarse para mitigar el riesgo de somnolencia o alergias.']
    );

    logDebug(`Recetas de prueba generadas para usuario id: ${userId}`);
  } catch (err) {
    logDebug(`Error al sembrar recetas: ${err.message}`, true);
  }
}

// --- GESTIÓN DE VISTAS (ENRUTADOR) ---
function navigateTo(screenId) {
  // Desactivar todas las pantallas
  const screens = document.querySelectorAll('.app-screen');
  screens.forEach(s => s.classList.remove('active'));

  // Activar la pantalla destino
  const activeScreen = document.getElementById(screenId);
  if (activeScreen) {
    activeScreen.classList.add('active');
    activeScreen.scrollTop = 0;
  }

  // Controlar visibilidad y estados del Navbar inferior
  const navbar = document.getElementById('app-navbar');
  const loggedInScreens = ['screen-home', 'screen-doctors', 'screen-booking', 'screen-appointment-detail', 'screen-prescriptions', 'screen-settings', 'screen-offline'];
  
  if (currentUser && loggedInScreens.includes(screenId)) {
    navbar.style.display = 'flex';
    
    // Activar botón correspondiente en el menú
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(n => n.classList.remove('active'));
    
    if (screenId === 'screen-home') document.getElementById('nav-home').classList.add('active');
    else if (screenId === 'screen-doctors' || screenId === 'screen-booking' || screenId === 'screen-appointment-detail') document.getElementById('nav-doctors').classList.add('active');
    else if (screenId === 'screen-prescriptions') document.getElementById('nav-prescriptions').classList.add('active');
    else if (screenId === 'screen-settings') document.getElementById('nav-settings').classList.add('active');
    
    // Botón de atrás en Ajustes vuelve a Home cuando estás logueado
    document.getElementById('settings-back-btn').onclick = () => navigateTo('screen-home');
  } else {
    navbar.style.display = 'none';
    document.getElementById('settings-back-btn').onclick = () => navigateTo('screen-welcome');
  }

  // Cargar datos contextuales según la pantalla
  if (screenId === 'screen-home') {
    updateDashboard();
  } else if (screenId === 'screen-doctors') {
    loadDoctors();
  } else if (screenId === 'screen-prescriptions') {
    loadPrescriptions();
  } else if (screenId === 'screen-settings') {
    updateSettingsScreen();
  } else if (screenId === 'screen-offline') {
    initOfflineScreen();
  }
}

// --- FLUX: REGISTRO Y AUTENTICACIÓN ---

// Enviar Registro
async function handleRegister(event) {
  event.preventDefault();
  
  const name = document.getElementById('reg-name').value.trim();
  const age = parseInt(document.getElementById('reg-age').value);
  const dni = document.getElementById('reg-dni').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const phone = document.getElementById('reg-phone').value.trim();
  const password = document.getElementById('reg-password').value;
  const termsAccepted = document.getElementById('reg-terms').checked;

  if (!termsAccepted) {
    showToast('Debes aceptar los términos y condiciones', 'error');
    return;
  }

  if (password.length < 6) {
    showToast('La contraseña debe tener al menos 6 caracteres', 'error');
    return;
  }

  try {
    // Comprobar si el email ya existe
    const checkUser = await executeSql('SELECT * FROM users WHERE email = ?', [email]);
    if (checkUser.rows && checkUser.rows.length > 0) {
      showToast('Este correo electrónico ya está registrado.', 'error');
      return;
    }

    // Insertar en la Base de Datos
    const insertRes = await executeSql(
      'INSERT INTO users (name, age, dni, email, phone, password, terms_accepted) VALUES (?, ?, ?, ?, ?, ?, 1)',
      [name, age, dni, email, phone, password]
    );

    // Obtener usuario creado (especialmente en demo para saber su id)
    let newUserId = insertRes.last_insert_rowid;
    if (!newUserId) {
      const getNewUser = await executeSql('SELECT * FROM users WHERE email = ?', [email]);
      newUserId = getNewUser.rows[0].id;
    }

    // Crear recetas médicas iniciales para que el usuario tenga algo en su panel
    await seedUserPrescriptions(newUserId);

    // Loguear
    currentUser = {
      id: newUserId,
      name: name,
      email: email,
      dni: dni
    };
    
    localStorage.setItem('medi_current_user', JSON.stringify(currentUser));
    showToast('¡Cuenta creada correctamente!', 'success');
    
    // Limpiar formulario
    document.getElementById('form-register').reset();
    
    // Ir a menú principal
    navigateTo('screen-home');

  } catch (err) {
    console.error('Error al registrar:', err);
    showToast('Error al crear la cuenta. Inténtalo de nuevo.', 'error');
  }
}

// Iniciar Sesión
async function handleLogin(event) {
  event.preventDefault();
  
  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;

  try {
    const res = await executeSql('SELECT * FROM users WHERE email = ? AND password = ?', [email, password]);
    
    if (res.rows && res.rows.length > 0) {
      const user = res.rows[0];
      currentUser = {
        id: user.id,
        name: user.name,
        email: user.email,
        dni: user.dni
      };
      
      localStorage.setItem('medi_current_user', JSON.stringify(currentUser));
      showToast(`¡Bienvenido, ${user.name}!`, 'success');
      
      document.getElementById('form-login').reset();
      navigateTo('screen-home');
    } else {
      showToast('Correo o contraseña incorrectos.', 'error');
    }
  } catch (err) {
    console.error('Error al iniciar sesión:', err);
    showToast('Error de conexión a la base de datos.', 'error');
  }
}

// Cerrar Sesión
function handleLogout() {
  currentUser = null;
  localStorage.removeItem('medi_current_user');
  showToast('Sesión cerrada con éxito', 'success');
  navigateTo('screen-welcome');
}

// --- FLUX: PANEL PRINCIPAL ---
async function updateDashboard() {
  if (!currentUser) return;

  // Actualizar textos
  document.getElementById('home-user-name').textContent = currentUser.name;
  document.getElementById('home-avatar').textContent = currentUser.name.charAt(0).toUpperCase();

  // Actualizar descripción de la base de datos
  const dbDesc = document.getElementById('health-card-desc');
  dbDesc.textContent = dbConfig.isDemo ? 'Modo Demo (Base de datos local)' : 'Conectado a Turso Cloud';

  // Buscar última cita agendada
  try {
    const res = await executeSql(
      'SELECT a.*, d.name as doctor_name, d.specialty as doctor_specialty FROM appointments a JOIN doctors d ON a.doctor_id = d.id WHERE a.user_id = ? ORDER BY a.id DESC LIMIT 1',
      [currentUser.id]
    );

    const card = document.getElementById('upcoming-appointment-card');
    
    if (res.rows && res.rows.length > 0) {
      const app = res.rows[0];
      card.className = 'appointment-card filled';
      card.innerHTML = `
        <div class="app-doc-info" style="cursor:pointer;" onclick="viewAppointmentZoom(${app.id})">
          <div class="app-doc-avatar">${app.doctor_name.split(' ').slice(-1)[0].charAt(0)}</div>
          <div style="flex:1; text-align:left;">
            <h5 style="margin:0;font-size:13px;font-weight:700;">${app.doctor_name}</h5>
            <p style="margin:0;font-size:11px;color:var(--text-muted);">${app.doctor_specialty}</p>
          </div>
          <i data-lucide="video" style="color:#2D8CFF;width:18px;height:18px;margin-right:4px;"></i>
        </div>
        <div class="app-date-time" style="cursor:pointer; width:100%; display:flex; justify-content:space-between; margin-top:6px;" onclick="viewAppointmentZoom(${app.id})">
          <div class="badge-time" style="font-size:10px;"><i data-lucide="calendar" style="width:12px;height:12px;"></i> ${app.date}</div>
          <div class="badge-time" style="font-size:10px;"><i data-lucide="clock" style="width:12px;height:12px;"></i> ${app.time}</div>
        </div>
      `;
      lucide.createIcons();
    } else {
      card.className = 'appointment-card empty';
      card.innerHTML = `
        <i data-lucide="calendar"></i>
        <p>No tienes citas programadas por el momento.</p>
      `;
      lucide.createIcons();
    }
  } catch (err) {
    console.error('Error al cargar próxima cita en dashboard:', err);
  }

  // Actualizar el contador de cupos
  renderSlotsBanner();
}

// --- FLUX: CUPOS DISPONIBLES POR DÍA (SAN JUAN DE LURIGANCHO) ---

const SLOTS_MAX = 200;
const SLOTS_KEY = 'medi_slots_sjl';

// Obtiene los cupos del día actual (reinicia si es un día nuevo)
function getTodaySlots() {
  const todayStr = new Date().toLocaleDateString('es-PE');
  const raw = localStorage.getItem(SLOTS_KEY);
  if (raw) {
    try {
      const saved = JSON.parse(raw);
      if (saved.date === todayStr) return saved.remaining;
    } catch (e) {}
  }
  // Nuevo día: reiniciar a 200
  localStorage.setItem(SLOTS_KEY, JSON.stringify({ date: todayStr, remaining: SLOTS_MAX }));
  return SLOTS_MAX;
}

// Decrementa un cupo y guarda
function consumeSlot() {
  const todayStr = new Date().toLocaleDateString('es-PE');
  const current = getTodaySlots();
  const newVal = Math.max(0, current - 1);
  localStorage.setItem(SLOTS_KEY, JSON.stringify({ date: todayStr, remaining: newVal }));
  return newVal;
}

// Actualiza el banner en el DOM con animación y colores de alerta
function renderSlotsBanner() {
  const remaining = getTodaySlots();
  const numEl = document.getElementById('slots-count-num');
  const ring = numEl ? numEl.closest('.slots-count-ring') : null;
  if (!numEl) return;

  // Animar el número
  const current = parseInt(numEl.textContent) || SLOTS_MAX;
  if (current !== remaining) {
    numEl.style.transform = 'scale(1.3)';
    numEl.style.color = '#FFD43B';
    setTimeout(() => {
      numEl.textContent = remaining;
      numEl.style.transform = 'scale(1)';
      numEl.style.color = 'white';
    }, 200);
  } else {
    numEl.textContent = remaining;
  }

  // Color del anillo según urgencia
  if (ring) {
    ring.classList.remove('warning', 'urgent');
    if (remaining <= 20) ring.classList.add('urgent');
    else if (remaining <= 60) ring.classList.add('warning');
  }
}

// --- FLUX: MEDICOS Y CALENDARIO ---

// Buscar y cargar médicos — muestra primero la cuadrícula de especialidades
async function loadDoctors() {
  try {
    const res = await executeSql('SELECT * FROM doctors');
    allDoctors = res.rows || [];
  } catch (err) {
    allDoctors = [];
  }
  // Siempre empezar mostrando la cuadrícula de especialidades
  showSpecialtiesGrid();
}

// Configuración de especialidades (emoji, nombre, color)
const SPECIALTY_CONFIG = {
  'Medicina General': { emoji: '🩺', color: '#2563EB', bg: '#EFF6FF', border: '#BFDBFE' },
  'Pediatría':        { emoji: '🧸', color: '#D97706', bg: '#FFFBEB', border: '#FDE68A' },
  'Ginecología':      { emoji: '🌸', color: '#DB2777', bg: '#FDF2F8', border: '#FBCFE8' },
  'Cardiología':      { emoji: '❤️', color: '#DC2626', bg: '#FEF2F2', border: '#FECACA' },
  'Dermatología':     { emoji: '🌿', color: '#16A34A', bg: '#F0FDF4', border: '#BBF7D0' },
  'Psicología':       { emoji: '🧠', color: '#7C3AED', bg: '#F5F3FF', border: '#DDD6FE' },
  'Nutrición':        { emoji: '🥗', color: '#059669', bg: '#ECFDF5', border: '#A7F3D0' },
  'Medicina Interna': { emoji: '🏛️', color: '#374151', bg: '#F9FAFB', border: '#E5E7EB' },
};

// Mostrar la cuadrícula de especialidades
// Nombres de visualización para que coincidan exactamente con la imagen del celular
const SPECIALTY_DISPLAY_NAMES = {
  'Medicina General': 'Médico General',
  'Pediatría': 'Pediatra',
  'Ginecología': 'Ginecología',
  'Cardiología': 'Cardiólogo',
  'Dermatología': 'Dermatóloga',
  'Psicología': 'Psicología',
  'Nutrición': 'Nutrición',
  'Medicina Interna': 'Medicina interna'
};

// Mostrar la cuadrícula de especialidades
function showSpecialtiesGrid() {
  document.getElementById('view-specialties').style.display = 'block';
  document.getElementById('view-doctors-in-specialty').style.display = 'none';
  document.getElementById('doctors-screen-title').textContent = 'Especialidades';

  // Usar siempre las especialidades definidas para garantizar que aparezcan todas
  const ordered = Object.keys(SPECIALTY_CONFIG);

  const grid = document.getElementById('specialties-emoji-grid');
  grid.innerHTML = ordered.map(specialty => {
    const cfg = SPECIALTY_CONFIG[specialty] || { emoji: '🏥', color: '#6B7280', bg: '#F9FAFB', border: '#E5E7EB' };
    
    // Contar de manera tolerante (sin importar minúsculas/acentos)
    const count = allDoctors.filter(d => 
      d.specialty.toLowerCase().trim().replace(/á/g, 'a').replace(/é/g, 'e').replace(/í/g, 'i').replace(/ó/g, 'o').replace(/ú/g, 'u') === 
      specialty.toLowerCase().trim().replace(/á/g, 'a').replace(/é/g, 'e').replace(/í/g, 'i').replace(/ó/g, 'o').replace(/ú/g, 'u')
    ).length;

    // Mostrar siempre al menos 2 esp. (como fallback si la base de datos local aún no tiene los nuevos doctores sembrados)
    const displayCount = count > 0 ? count : 2;

    const displayName = SPECIALTY_DISPLAY_NAMES[specialty] || specialty;
    return `
      <div class="spec-emoji-card" onclick="selectSpecialty('${specialty.replace(/'/g, "\\'")}')">
        <div class="spec-emoji">${cfg.emoji}</div>
        <div class="spec-name">${displayName}</div>
        <div class="spec-tarifa">Tarifa regular: S/ 30</div>
        <div class="spec-doc-badge">${displayCount} esp.</div>
      </div>
    `;
  }).join('');
}

// Seleccionar especialidad → mostrar doctores de esa especialidad
function selectSpecialty(specialty) {
  window._currentSpecialty = specialty;
  document.getElementById('view-specialties').style.display = 'none';
  document.getElementById('view-doctors-in-specialty').style.display = 'block';

  const cfg = SPECIALTY_CONFIG[specialty] || {};
  const emoji = cfg.emoji || '🏥';
  document.getElementById('doctors-screen-title').textContent = `${emoji} ${specialty}`;

  // Limpiar buscador
  const inp = document.getElementById('doctor-search-input');
  if (inp) inp.value = '';

  // Filtrar y mostrar los doctores de esa especialidad
  const docs = allDoctors.filter(d => 
    d.specialty.toLowerCase().trim().replace(/á/g, 'a').replace(/é/g, 'e').replace(/í/g, 'i').replace(/ó/g, 'o').replace(/ú/g, 'u') === 
    specialty.toLowerCase().trim().replace(/á/g, 'a').replace(/é/g, 'e').replace(/í/g, 'i').replace(/ó/g, 'o').replace(/ú/g, 'u')
  );
  renderDoctorsList(docs);

  // Cambiar el botón de regreso para volver a especialidades
  const backBtn = document.querySelector('#screen-doctors .btn-back');
  if (backBtn) backBtn.onclick = showSpecialtiesGrid;
}

// Renderizar la lista de doctores en formato tarjeta vertical
function renderDoctorsList(list) {
  const container = document.getElementById('doctors-list-container');
  if (!list || list.length === 0) {
    container.innerHTML = '<div style="text-align:center;padding:20px;color:var(--text-muted);font-size:13px;">No se encontraron médicos.</div>';
    return;
  }

  container.innerHTML = list.map(doc => {
    const ratingCount = Math.round(doc.rating || 5);
    let starsHtml = '';
    for (let i = 0; i < ratingCount; i++) starsHtml += '<i data-lucide="star"></i>';
    const cfg = SPECIALTY_CONFIG[doc.specialty] || {};
    const color = cfg.color || 'var(--primary)';

    return `
      <div class="doctor-card-vertical animate-slide-up">
        <div class="doc-card-header">
          <div class="doc-circle-avatar" style="border-color:${color};">${doc.avatar}</div>
        </div>
        <div class="doc-card-body">
          <h4 class="doc-card-name">${doc.name}</h4>
          <span class="doc-card-specialty">${doc.specialty}</span>
          <span class="doc-card-cmp">${doc.cmp || 'CMP 100000'}</span>
          <div class="doc-card-rating">
            <div class="stars-box">${starsHtml}</div>
            <span class="reviews-count">(${doc.reviews || 0} ${t('opinions')})</span>
          </div>
        </div>
        <div class="doc-card-footer">
          <button class="btn-card-action" onclick="selectDoctorForBooking(${doc.id})">
            ${t('knowMore')} <i data-lucide="chevron-right" style="width:12px;height:12px;stroke-width:3;"></i>
          </button>
        </div>
      </div>
    `;
  }).join('');

  lucide.createIcons();
}

// Filtrar médicos con buscador por nombre o especialidad
function filterDoctors() {
  const query = document.getElementById('doctor-search-input').value.toLowerCase().trim();
  const filtered = allDoctors.filter(d => 
    d.name.toLowerCase().includes(query) ||
    d.specialty.toLowerCase().includes(query)
  );
  renderDoctorsList(filtered);
}

// Filtrar médicos en la vista de doctores por especialidad
function filterDoctors() {
  const query = (document.getElementById('doctor-search-input')?.value || '').toLowerCase().trim();
  if (!query) {
    renderDoctorsList(allDoctors.filter(d => d.specialty === (window._currentSpecialty || '')));
    return;
  }
  const filtered = allDoctors.filter(d =>
    d.name.toLowerCase().includes(query) ||
    d.specialty.toLowerCase().includes(query)
  );
  renderDoctorsList(filtered);
}

// Iniciar flujo de reserva de cita
function startBookingFlow() {
  navigateTo('screen-doctors');
}

// Seleccionar médico y preparar calendario
async function selectDoctorForBooking(doctorId) {
  // Buscar médico localmente en la lista cargada
  selectedDoctor = allDoctors.find(d => d.id === doctorId);
  if (!selectedDoctor) return;

  // Llenar datos de médico en la pantalla de reserva
  const card = document.getElementById('booking-doctor-card');
  card.innerHTML = `
    <div class="doc-circle-avatar" style="width:54px;height:54px;font-size:16px;border-width:2px;margin:0;">${selectedDoctor.avatar}</div>
    <div class="doc-info" style="text-align:left;flex:1;">
      <h4 class="doc-card-name" style="font-size:14px;text-align:left;">${selectedDoctor.name}</h4>
      <span class="doc-card-specialty" style="font-size:11px;">${selectedDoctor.specialty}</span>
      <p style="font-size:10px;color:var(--text-muted);margin-top:2px;line-height:1.3;">${selectedDoctor.bio}</p>
    </div>
  `;

  // Limpiar selecciones
  selectedDate = null;
  selectedTime = null;
  document.getElementById('btn-confirm-booking').disabled = true;

  // Inicializar calendario en el mes actual
  currentMonth = new Date().getMonth();
  currentYear = new Date().getFullYear();
  renderCalendar();
  renderTimeSlots();
  
  navigateTo('screen-booking');
}

// Renderizar Calendario interactivo
function renderCalendar() {
  const months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  document.getElementById('cal-month-year').textContent = `${months[currentMonth]} ${currentYear}`;

  const grid = document.getElementById('calendar-days-grid');
  grid.innerHTML = '';

  const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay(); // 0 (Dom) a 6 (Sáb)
  const totalDays = new Date(currentYear, currentMonth + 1, 0).getDate();

  const today = new Date();
  
  // Rellenar días vacíos de la semana previa al inicio de mes
  for (let i = 0; i < firstDayIndex; i++) {
    grid.innerHTML += '<span class="empty-day"></span>';
  }

  // Rellenar días del mes
  for (let day = 1; day <= totalDays; day++) {
    const dateObj = new Date(currentYear, currentMonth, day);
    const dayOfWeek = dateObj.getDay(); // 0 = Dom, 6 = Sáb
    
    // Determinar si es un día en el pasado
    const isPast = dateObj < new Date(today.getFullYear(), today.getMonth(), today.getDate());
    
    // Disponibilidad: Lunes a Viernes son disponibles (1 a 5). Fin de semana cerrado.
    const isAvailable = (dayOfWeek >= 1 && dayOfWeek <= 5) && !isPast;

    let dayClass = 'disabled-day';
    if (isAvailable) {
      dayClass = 'available-day';
    }

    // Comprobar si está seleccionado actualmente
    const isSelected = selectedDate && 
                      selectedDate.day === day && 
                      selectedDate.month === currentMonth && 
                      selectedDate.year === currentYear;
    
    if (isSelected) {
      dayClass = 'selected-day';
    }

    grid.innerHTML += `
      <span class="${dayClass}" onclick="selectDate(${day}, ${isAvailable})">${day}</span>
    `;
  }
}

// Manejar cambio de mes
document.getElementById('cal-prev-month').onclick = () => {
  const now = new Date();
  if (currentYear > now.getFullYear() || (currentYear === now.getFullYear() && currentMonth > now.getMonth())) {
    currentMonth--;
    if (currentMonth < 0) {
      currentMonth = 11;
      currentYear--;
    }
    renderCalendar();
  }
};
document.getElementById('cal-next-month').onclick = () => {
  currentMonth++;
  if (currentMonth > 11) {
    currentMonth = 0;
    currentYear++;
  }
  renderCalendar();
};

// Seleccionar día
function selectDate(day, isAvailable) {
  if (!isAvailable) return;

  const dateString = `${day}/${currentMonth + 1}/${currentYear}`;
  selectedDate = { year: currentYear, month: currentMonth, day, dateString };
  
  // Re-renderizar calendario para marcar seleccionado
  renderCalendar();
  
  // Cargar y habilitar bloques de horas
  renderTimeSlots();
  selectedTime = null;
  document.getElementById('btn-confirm-booking').disabled = true;
}

// Renderizar bloques horarios
function renderTimeSlots() {
  const grid = document.getElementById('time-slots-grid');
  grid.innerHTML = '';

  if (!selectedDate) {
    grid.innerHTML = '<div style="grid-column: span 3; text-align:center; padding:10px; font-size:11px; color:var(--text-light);">Por favor, selecciona un día primero.</div>';
    return;
  }

  // Horarios de ejemplo
  const slots = ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'];

  grid.innerHTML = slots.map(time => {
    const isSelected = selectedTime === time;
    const btnClass = isSelected ? 'time-slot-btn selected' : 'time-slot-btn';
    return `<button class="${btnClass}" onclick="selectTime('${time}')">${time}</button>`;
  }).join('');
}

// Seleccionar bloque horario
function selectTime(time) {
  selectedTime = time;
  renderTimeSlots();
  
  // Habilitar botón de confirmación
  document.getElementById('btn-confirm-booking').disabled = false;
}

// Cargar y abrir los detalles de la consulta (Zoom link)
async function viewAppointmentZoom(appointmentId) {
  try {
    const res = await executeSql(
      'SELECT a.*, d.name as doctor_name, d.specialty as doctor_specialty, d.cmp as doctor_cmp, d.avatar as doctor_avatar FROM appointments a JOIN doctors d ON a.doctor_id = d.id WHERE a.id = ?',
      [appointmentId]
    );
    
    if (res.rows && res.rows.length > 0) {
      const app = res.rows[0];
      
      // Llenar datos de médico en la pantalla de teleconsulta Zoom
      document.getElementById('detail-doctor-container').innerHTML = `
        <div class="doc-circle-avatar" style="width:54px;height:54px;font-size:16px;border-width:2px;margin:0;">${app.doctor_avatar}</div>
        <div class="doc-info" style="text-align:left;flex:1;">
          <h4 class="doc-card-name" style="font-size:14px;text-align:left;margin:0;">${app.doctor_name}</h4>
          <span class="doc-card-specialty" style="font-size:11px;color:var(--text-muted);display:block;margin-top:2px;">${app.doctor_specialty}</span>
          <span class="doc-card-cmp" style="font-size:10px;color:var(--text-light);display:block;margin-top:1px;">${app.doctor_cmp || 'CMP 100000'}</span>
        </div>
      `;

      // Formatear y setear ID de Zoom y href del enlace
      // Generamos un ID de Zoom estable para esta cita (e.g. 845 2012 2026)
      const cleanMeetingId = app.id + "02" + app.user_id + "2026";
      const formattedMeetingId = cleanMeetingId.replace(/(\d{3})(\d{4})(\d{4})/, '$1 $2 $3');
      
      document.getElementById('zoom-meeting-id').textContent = formattedMeetingId;
      document.getElementById('btn-join-zoom').href = `https://zoom.us/j/${cleanMeetingId}`;
      
      navigateTo('screen-appointment-detail');
    }
  } catch (err) {
    console.error('Error al abrir la teleconsulta:', err);
    showToast('No se pudieron cargar los detalles de la consulta.', 'error');
  }
}

// Confirmar y agendar la cita médica → pasa primero por el pago
async function confirmBooking() {
  if (!currentUser || !selectedDoctor || !selectedDate || !selectedTime) return;

  // Guardar la cita pendiente en memoria (se persiste tras el pago)
  window.pendingBooking = {
    doctorId: selectedDoctor.id,
    date: selectedDate.dateString,
    time: selectedTime
  };

  // Llenar el banner de resumen en la pantalla de pago
  const card = document.getElementById('payment-summary-card');
  card.innerHTML = `
    <div class="ps-avatar">${selectedDoctor.avatar}</div>
    <div class="ps-info">
      <h4>${selectedDoctor.name}</h4>
      <p>${selectedDoctor.specialty}<br>${selectedDate.dateString} · ${selectedTime}</p>
    </div>
    <div class="ps-amount">
      <span>S/ 30</span>
      <small>Consulta</small>
    </div>
  `;

  // Reiniciar formulario de tarjeta y pestaña activa
  document.getElementById('form-card-payment').reset();
  switchPaymentTab('card');

  navigateTo('screen-payment');
}

// Cambiar pestaña del método de pago
function switchPaymentTab(method) {
  document.getElementById('pay-tab-card').classList.toggle('active', method === 'card');
  document.getElementById('pay-tab-yape').classList.toggle('active', method === 'yape');
  document.getElementById('panel-card').classList.toggle('active', method === 'card');
  document.getElementById('panel-yape').classList.toggle('active', method === 'yape');
  lucide.createIcons();
}

// Formatear número de tarjeta con espacios cada 4 dígitos
function formatCardNumber(input) {
  let v = input.value.replace(/\D/g, '').substring(0, 16);
  input.value = v.match(/.{1,4}/g)?.join(' ') || v;
}

// Formatear fecha de vencimiento MM/AA
function formatExpiry(input) {
  let v = input.value.replace(/\D/g, '').substring(0, 4);
  if (v.length >= 3) v = v.substring(0, 2) + '/' + v.substring(2);
  input.value = v;
}

// Procesar pago con tarjeta de crédito
async function handleCardPayment(event) {
  event.preventDefault();
  const btn = document.getElementById('btn-pay-card');
  btn.disabled = true;
  btn.innerHTML = '<i data-lucide="loader" class="animate-spin"></i> Procesando...';
  lucide.createIcons();

  // Simular procesamiento de pago (1.5s)
  await new Promise(resolve => setTimeout(resolve, 1500));

  try {
    await finalizarCita('tarjeta');
  } catch (e) {
    showToast('Error al confirmar el pago. Intenta de nuevo.', 'error');
    btn.disabled = false;
    btn.innerHTML = '<i data-lucide="lock"></i> Pagar y Confirmar Cita';
    lucide.createIcons();
  }
}

// Confirmar pago por Yape
async function handleYapePayment() {
  showToast('Verificando pago Yape...', 'info');
  await new Promise(resolve => setTimeout(resolve, 1000));
  try {
    await finalizarCita('yape');
  } catch (e) {
    showToast('Error al confirmar el pago. Intenta de nuevo.', 'error');
  }
}

// Persistir la cita en la BD y navegar a la sala de Zoom
async function finalizarCita(metodoPago) {
  if (!window.pendingBooking || !currentUser) return;
  const { doctorId, date, time } = window.pendingBooking;

  const insertRes = await executeSql(
    'INSERT INTO appointments (user_id, doctor_id, date, time) VALUES (?, ?, ?, ?)',
    [currentUser.id, doctorId, date, time]
  );

  let newAppId = insertRes.last_insert_rowid;
  if (!newAppId) {
    const getNewApp = await executeSql(
      'SELECT id FROM appointments WHERE user_id = ? ORDER BY id DESC LIMIT 1',
      [currentUser.id]
    );
    newAppId = getNewApp.rows[0].id;
  }

  window.pendingBooking = null;

  // Decrementar cupos disponibles del día
  consumeSlot();

  const metodoTexto = metodoPago === 'yape' ? 'Yape' : 'tarjeta de crédito';
  showToast(`¡Pago con ${metodoTexto} confirmado! Cita agendada.`, 'success');

  // Navegar a la sala de Zoom
  await viewAppointmentZoom(newAppId);

  // Ganar 20 puntos por la cita
  earnPoints(20, `Cita agendada`);
}


// Cerrar modal de confirmación y volver (obsoleto pero lo dejamos por si acaso)
function closeBookingSuccessAndReturn() {
  document.getElementById('modal-booking-success').classList.remove('active');
  navigateTo('screen-home');
}

// --- FLUX: MEDICAMENTOS Y RECETAS ---
async function loadPrescriptions() {
  if (!currentUser) return;

  const container = document.getElementById('prescriptions-list-container');
  container.innerHTML = '<div style="text-align:center;padding:20px;color:var(--text-muted);font-size:13px;">Cargando tus recetas...</div>';

  try {
    const res = await executeSql('SELECT * FROM prescriptions WHERE user_id = ?', [currentUser.id]);
    const list = res.rows || [];

    if (list.length === 0) {
      container.innerHTML = `
        <div style="text-align:center;padding:40px 20px;color:var(--text-light);font-size:13px;display:flex;flex-direction:column;align-items:center;gap:10px;">
          <i data-lucide="pill" style="width:36px;height:36px;opacity:0.5;"></i>
          <p>No posees medicamentos recetados registrados.</p>
        </div>
      `;
      lucide.createIcons();
      return;
    }

    container.innerHTML = list.map(presc => `
      <div class="prescription-card animate-slide-up">
        <div class="presc-header">
          <div class="presc-doc-info">
            <div class="presc-icon-box"><i data-lucide="pill"></i></div>
            <div class="presc-doc-details">
              <h4>${presc.medicine_name}</h4>
              <p>Recetado por: ${presc.doctor_name}</p>
            </div>
          </div>
          <span class="presc-date">${presc.date}</span>
        </div>
        
        <div class="presc-medicine">
          <div class="presc-med-name" style="font-size:12px;color:var(--text-muted);font-weight:500;">Dosis e Intervalo:</div>
          <span class="presc-badge active">${presc.dosage} | ${presc.frequency}</span>
        </div>

        <div class="presc-instructions">
          <div class="presc-inst-row">
            <i data-lucide="info"></i>
            <strong>Instrucciones médicas:</strong>
          </div>
          <p style="font-size:11px;color:var(--text-muted);padding-left:20px;line-height:1.4;">
            ${presc.instructions}
          </p>
        </div>

        <button class="btn-download-presc" onclick="simulateDownloadPresc('${presc.medicine_name}', '${presc.doctor_name}')">
          <i data-lucide="download" style="width:14px;height:14px;"></i> Descargar Receta Médica PDF
        </button>
      </div>
    `).join('');

    lucide.createIcons();

  } catch (err) {
    container.innerHTML = '<div style="text-align:center;padding:20px;color:var(--danger);font-size:13px;">Error al cargar recetas de medicamentos.</div>';
  }
}

// Simular la descarga de un archivo PDF
function simulateDownloadPresc(medName, docName) {
  showToast('Generando documento digital...', 'success');
  
  setTimeout(() => {
    showToast(`PDF de ${medName} descargado con éxito.`, 'success');
  }, 1200);
}

// --- CONFIGURACIÓN DE BASE DE DATOS Y CONEXIONES (MANEJAR CUENTA) ---

// Cambiar la pestaña activa en la pantalla de ajustes
function switchSettingsTab(tabName) {
  // Botones
  document.getElementById('tab-btn-account').classList.toggle('active', tabName === 'account');
  document.getElementById('tab-btn-medical').classList.toggle('active', tabName === 'medical');
  document.getElementById('tab-btn-points').classList.toggle('active', tabName === 'points');
  // Paneles
  document.getElementById('panel-account').classList.toggle('active', tabName === 'account');
  document.getElementById('panel-medical').classList.toggle('active', tabName === 'medical');
  document.getElementById('panel-points').classList.toggle('active', tabName === 'points');
  // Acciones por pestaña
  if (tabName === 'points') renderPointsPanel();
  if (tabName === 'medical') {
    // Asegurar que siempre empieza en la vista pasaporte
    toggleMedicalEdit(false);
    renderMedicalPassport();
  }
  lucide.createIcons();
}

// Sistema de Puntos — constantes
const POINTS_PER_APPT = 20;
const POINTS_GOAL = 100;

// Obtener puntos actuales del usuario
function getPointsData() {
  if (!currentUser) return { balance: 0, history: [] };
  const key = `medi_points_${currentUser.id}`;
  const raw = localStorage.getItem(key);
  if (raw) {
    try { return JSON.parse(raw); } catch (e) {}
  }
  return { balance: 0, history: [] };
}

// Guardar puntos
function savePointsData(data) {
  if (!currentUser) return;
  localStorage.setItem(`medi_points_${currentUser.id}`, JSON.stringify(data));
}

// Ganar puntos y añadir al historial
function earnPoints(amount, reason) {
  if (!currentUser) return;
  const data = getPointsData();
  data.balance = (data.balance || 0) + amount;
  data.history = data.history || [];
  data.history.unshift({
    type: 'earn',
    desc: reason,
    pts: amount,
    date: new Date().toLocaleDateString('es-PE', { day: 'numeric', month: 'short' })
  });
  // Guardar solo los últimos 20 registros
  data.history = data.history.slice(0, 20);
  savePointsData(data);
  showToast(`⭐ +${amount} puntos ganados por: ${reason}`, 'success');
}

// Canjear descuento al hacer click en la barra llena
function claimDiscount() {
  const data = getPointsData();
  if ((data.balance || 0) < POINTS_GOAL) return; // Barra no está llena aún
  
  // Restar 100 puntos (los usados para el descuento)
  data.balance = data.balance - POINTS_GOAL;
  data.history = data.history || [];
  data.history.unshift({
    type: 'claim',
    desc: '50% de descuento canjeado',
    pts: -POINTS_GOAL,
    date: new Date().toLocaleDateString('es-PE', { day: 'numeric', month: 'short' })
  });
  data.history = data.history.slice(0, 20);
  savePointsData(data);

  showToast('🎉 ¡Descuento del 50% activado! Se aplicará en tu próxima cita.', 'success');
  renderPointsPanel();
}

// Renderizar el panel completo de puntos
function renderPointsPanel() {
  if (!currentUser) return;
  const data = getPointsData();
  const balance = data.balance || 0;
  const inCycle = balance % POINTS_GOAL; // Puntos en el ciclo actual (0-99)
  const pct = Math.min(100, Math.round((inCycle / POINTS_GOAL) * 100));
  const isComplete = balance >= POINTS_GOAL;

  // Número total de puntos
  const totalEl = document.getElementById('points-total-display');
  if (totalEl) totalEl.textContent = balance;

  // Barra de progreso
  const fill = document.getElementById('points-bar-fill');
  const pctEl = document.getElementById('points-bar-percent');
  const bar = document.getElementById('points-bar-container');
  const fraction = document.getElementById('points-progress-fraction');
  const lockEl = document.getElementById('points-bar-lock');
  const hintEl = document.getElementById('points-reward-hint');
  const claimEl = document.getElementById('points-claim-ready');

  if (fill && pctEl && bar) {
    fill.style.width = (isComplete ? 100 : pct) + '%';
    fill.classList.toggle('complete', isComplete);
    pctEl.textContent = isComplete ? '100%' : pct + '%';
    bar.classList.toggle('complete', isComplete);
  }
  if (fraction) fraction.textContent = `${isComplete ? 100 : inCycle} / ${POINTS_GOAL}`;

  // Candado / ícono de recompensa en la barra
  if (lockEl) {
    lockEl.innerHTML = isComplete
      ? '<i data-lucide="star" style="fill:rgba(255,200,0,0.8);"></i>'
      : '<i data-lucide="lock"></i>';
    lucide.createIcons();
  }

  // Mostrar/ocultar mensaje de canje
  if (hintEl) hintEl.style.display = isComplete ? 'none' : 'flex';
  if (claimEl) claimEl.style.display = isComplete ? 'flex' : 'none';

  // Historial de transacciones
  const histList = document.getElementById('points-history-list');
  if (histList) {
    if (!data.history || data.history.length === 0) {
      histList.innerHTML = '<p style="font-size:12px;color:var(--text-light);text-align:center;padding:12px 0;">Aun no tienes puntos acumulados. ¡Agenda tu primera cita!</p>';
    } else {
      histList.innerHTML = data.history.map(h => `
        <div class="points-history-item">
          <div class="points-history-dot ${h.type}">
            <i data-lucide="${h.type === 'earn' ? 'plus-circle' : 'gift'}"></i>
          </div>
          <div style="flex:1;">
            <div class="phi-desc">${h.desc}</div>
            <div class="phi-sub">${h.date}</div>
          </div>
          <div class="phi-pts ${h.pts < 0 ? 'minus' : ''}">${h.pts > 0 ? '+' : ''}${h.pts} pts</div>
        </div>
      `).join('');
      lucide.createIcons();
    }
  }
}


// Alternar entre vista pasaporte y vista edición
function toggleMedicalEdit(showEdit) {
  document.getElementById('passport-view').style.display = showEdit ? 'none' : 'block';
  document.getElementById('medical-edit-view').style.display = showEdit ? 'block' : 'none';
  if (!showEdit) {
    // Refrescar pasaporte al volver
    renderMedicalPassport();
  }
  lucide.createIcons();
}

// Renderizar el pasaporte médico con datos actuales
function renderMedicalPassport() {
  if (!currentUser) return;
  const savedHistory = localStorage.getItem(`medi_medical_${currentUser.id}`);
  const h = savedHistory ? JSON.parse(savedHistory) : {};

  // Datos de identidad
  const name = currentUser.name || '—';
  const dni = currentUser.dni || '—';
  const blood = h.blood_type || '—';
  const center = h.health_center || '—';

  // Actualizar pasaporte
  const set = (id, val) => { const el = document.getElementById(id); if(el) el.textContent = val || 'Sin información registrada'; };
  const setEl = (id, val) => { const el = document.getElementById(id); if(el) el.textContent = val; };

  setEl('pp-name', name);
  setEl('pp-dni', dni);
  setEl('pp-blood', blood);
  setEl('pp-center', center);
  set('pp-allergies', h.allergies);
  set('pp-chronic', h.chronic);
  set('pp-meds', h.active_meds);
  set('pp-surgeries', h.surgeries);

  // Foto/iniciales del pasaporte
  const photoEl = document.getElementById('passport-photo-initials');
  if (photoEl) photoEl.textContent = name.charAt(0).toUpperCase();

  // MRZ line
  const mrzEl = document.getElementById('pp-mrz');
  if (mrzEl) {
    const mrzName = name.toUpperCase().replace(/\s+/g, '<').substring(0, 20);
    mrzEl.textContent = `P<PER${mrzName}<<<<<<DNI${dni}`;
  }

  // QR ID chip
  const qrIdEl = document.getElementById('qr-patient-id');
  if (qrIdEl) qrIdEl.textContent = `ID: MED-${currentUser.id || '0000'}-${(currentUser.dni || '00000000').substring(0,4)}`;

  // Generar QR
  generatePassportQR(h, name, dni, blood, center);
}

// Generar el código QR del pasaporte médico
function generatePassportQR(h, name, dni, blood, center) {
  const qrContainer = document.getElementById('passport-qr-canvas');
  if (!qrContainer) return;

  // Datos compactos para el QR
  const qrData = JSON.stringify({
    app: 'MediYa',
    id: `MED-${currentUser.id}`,
    nombre: name,
    dni: dni,
    sangre: blood,
    centro: center,
    alergias: h.allergies || '',
    cronicas: h.chronic || '',
    medicamentos: h.active_meds || '',
    cirugias: h.surgeries || '',
  });

  // Limpiar QR anterior
  qrContainer.innerHTML = '';

  // Usar QRCode library si está disponible, o imagen fallback
  if (typeof QRCode !== 'undefined') {
    try {
      new QRCode(qrContainer, {
        text: qrData,
        width: 100,
        height: 100,
        colorDark: '#1a3a5c',
        colorLight: '#f8fafc',
        correctLevel: QRCode.CorrectLevel.M,
      });
    } catch(e) {
      qrContainer.innerHTML = `<img src="https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${encodeURIComponent(qrData.substring(0,200))}" style="border-radius:8px;" alt="QR">`;
    }
  } else {
    // Fallback a API de QR
    qrContainer.innerHTML = `<img src="https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${encodeURIComponent(qrData.substring(0,200))}" style="border-radius:8px;" alt="QR Historial Médico">`;
  }
}

// Sincronizar UI con el estado del usuario logueado e inicializar campos
async function updateSettingsScreen() {
  if (currentUser) {
    try {
      const res = await executeSql('SELECT * FROM users WHERE id = ?', [currentUser.id]);
      if (res.rows && res.rows.length > 0) {
        const user = res.rows[0];
        // Panel Mi Cuenta
        document.getElementById('acc-name').value = user.name;
        document.getElementById('acc-dni').value = user.dni;
        document.getElementById('acc-email').value = user.email;
        document.getElementById('acc-phone').value = user.phone;
        document.getElementById('acc-password').value = '';
        // Panel Historial Médico — datos de identidad (solo lectura)
        document.getElementById('med-name').value = user.name;
        document.getElementById('med-dni').value = user.dni;
      }
    } catch (e) {
      console.error('Error al cargar datos del usuario:', e);
    }

    // Cargar historial médico guardado en localStorage
    const savedHistory = localStorage.getItem(`medi_medical_${currentUser.id}`);
    if (savedHistory) {
      try {
        const h = JSON.parse(savedHistory);
        if (document.getElementById('med-blood-type')) document.getElementById('med-blood-type').value = h.blood_type || '';
        if (document.getElementById('med-health-center')) document.getElementById('med-health-center').value = h.health_center || '';
        if (document.getElementById('med-allergies')) document.getElementById('med-allergies').value = h.allergies || '';
        if (document.getElementById('med-chronic')) document.getElementById('med-chronic').value = h.chronic || '';
        if (document.getElementById('med-active-meds')) document.getElementById('med-active-meds').value = h.active_meds || '';
        if (document.getElementById('med-surgeries')) document.getElementById('med-surgeries').value = h.surgeries || '';
      } catch (e) {
        console.error('Error al cargar historial médico:', e);
      }
    }
  }

  // Pre-llenar campos de conexión avanzada
  document.getElementById('settings-db-url').value = dbConfig.url;
  document.getElementById('settings-db-token').value = dbConfig.token;
  document.getElementById('settings-demo-mode').checked = dbConfig.isDemo;

  const btnLogout = document.getElementById('btn-logout');
  if (currentUser) {
    btnLogout.style.display = 'block';
  } else {
    btnLogout.style.display = 'none';
  }

  // Siempre volver a la primera pestaña al abrir
  switchSettingsTab('account');
  updateDbBadge();
}

// Guardar Historial Médico del Paciente (persistido en localStorage)
function handleSaveMedicalHistory(event) {
  event.preventDefault();
  if (!currentUser) return;

  const history = {
    blood_type: document.getElementById('med-blood-type').value,
    health_center: document.getElementById('med-health-center').value,
    allergies: document.getElementById('med-allergies').value,
    chronic: document.getElementById('med-chronic').value,
    active_meds: document.getElementById('med-active-meds').value,
    surgeries: document.getElementById('med-surgeries').value,
    updated_at: new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' })
  };

  localStorage.setItem(`medi_medical_${currentUser.id}`, JSON.stringify(history));
  showToast('¡Historial médico guardado correctamente!', 'success');
  // Regresar a la vista pasaporte y actualizarla
  toggleMedicalEdit(false);
}




// Guardar cambios en los datos de la cuenta (Manejar Cuenta)
async function handleUpdateAccount(event) {
  event.preventDefault();
  if (!currentUser) return;

  const email = document.getElementById('acc-email').value.trim();
  const phone = document.getElementById('acc-phone').value.trim();
  const newPassword = document.getElementById('acc-password').value;

  try {
    // Validar unicidad del correo electrónico
    const checkEmail = await executeSql('SELECT * FROM users WHERE email = ? AND id != ?', [email, currentUser.id]);
    if (checkEmail.rows && checkEmail.rows.length > 0) {
      showToast('Este correo ya está registrado en otra cuenta.', 'error');
      return;
    }

    let sql = 'UPDATE users SET email = ?, phone = ? WHERE id = ?';
    let args = [email, phone, currentUser.id];

    if (newPassword) {
      if (newPassword.length < 6) {
        showToast('La nueva contraseña debe tener al menos 6 caracteres', 'error');
        return;
      }
      sql = 'UPDATE users SET email = ?, phone = ?, password = ? WHERE id = ?';
      args = [email, phone, newPassword, currentUser.id];
    }

    const res = await executeSql(sql, args);
    
    if (res.affected_row_count > 0 || dbConfig.isDemo) {
      // Simular la modificación si estamos en local
      if (dbConfig.isDemo) {
        const users = localDb.get('users');
        const idx = users.findIndex(u => u.id === currentUser.id);
        if (idx !== -1) {
          users[idx].email = email;
          users[idx].phone = phone;
          if (newPassword) users[idx].password = newPassword;
          localDb.set('users', users);
        }
      }

      // Actualizar datos de sesión en caché
      currentUser.email = email;
      localStorage.setItem('medi_current_user', JSON.stringify(currentUser));
      
      showToast('¡Datos de la cuenta actualizados!', 'success');
      document.getElementById('acc-password').value = '';
      
      updateDashboard();
    } else {
      showToast('No se pudieron guardar los cambios en la base de datos.', 'error');
    }

  } catch (err) {
    console.error('Error al guardar datos de la cuenta:', err);
    showToast('Error al actualizar datos de la cuenta.', 'error');
  }
}

// Actualizar chapa de estado visual
function updateDbBadge() {
  const badge = document.getElementById('db-status-badge');
  const dot = badge.querySelector('.status-dot');
  const text = badge.querySelector('.status-text');

  if (dbConfig.isDemo) {
    badge.className = 'db-status-badge disconnected';
    text.textContent = 'Desconectado (Modo Demo Local)';
  } else {
    badge.className = 'db-status-badge connected';
    text.textContent = 'Conectado a Turso (Remoto)';
  }
}

// Conmutar Modo Demo
function toggleDemoMode(checked) {
  dbConfig.isDemo = checked;
  updateDbBadge();
}

// Guardar y probar conexión
async function saveDatabaseConfig() {
  const url = document.getElementById('settings-db-url').value.trim();
  const token = document.getElementById('settings-db-token').value.trim();
  const isDemo = document.getElementById('settings-demo-mode').checked;

  if (!isDemo && !url) {
    showToast('Debes ingresar la URL si no estás en Modo Demo', 'error');
    return;
  }

  // Actualizar variables temporales
  dbConfig.url = url;
  dbConfig.token = token;
  dbConfig.isDemo = isDemo;

  const badge = document.getElementById('db-status-badge');
  const text = badge.querySelector('.status-text');
  
  badge.className = 'db-status-badge';
  text.textContent = 'Comprobando conexión...';
  
  document.getElementById('db-debug-output').style.display = 'block';
  logDebug('Probando conexión con la base de datos...');

  try {
    // Probar ejecutando un SELECT 1 simple
    const res = await executeSql('SELECT 1 as test');
    logDebug('Conexión probada con éxito.');
    
    // Guardar definitivamente
    localStorage.setItem('medi_db_config', JSON.stringify(dbConfig));
    updateDbBadge();
    showToast('Configuración guardada y conectada.', 'success');
    
    // Inicializar tablas automáticamente en la base remota
    if (!isDemo) {
      await initializeRemoteTables();
    }
  } catch (err) {
    badge.className = 'db-status-badge error';
    text.textContent = 'Error de Conexión';
    logDebug(`Error al guardar configuración: ${err.message}`, true);
    showToast('Error al conectar. Verifica tus credenciales.', 'error');
  }
}

// --- MODALES GENERALES ---
function openTermsModal() {
  document.getElementById('modal-terms').classList.add('active');
}
function closeTermsModal() {
  document.getElementById('modal-terms').classList.remove('active');
}
function acceptTermsAndClose() {
  document.getElementById('reg-terms').checked = true;
  closeTermsModal();
}

// --- SISTEMA DE TOAST NOTIFICATION ---
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  let iconName = 'check-circle';
  if (type === 'error') iconName = 'alert-triangle';
  
  toast.innerHTML = `
    <i data-lucide="${iconName}" style="width:16px;height:16px;"></i>
    <span>${message}</span>
  `;

  container.appendChild(toast);
  lucide.createIcons();

  // Borrar después de que pase la animación (3 segundos)
  setTimeout(() => {
    toast.remove();
  }, 3000);
}

// --- ACTUALIZACIONES DE SISTEMA ---

// Actualizar hora del reloj del celular
function updateClock() {
  const clock = document.getElementById('status-time');
  if (!clock) return;
  const now = new Date();
  let hours = now.getHours();
  let minutes = now.getMinutes();
  
  // Formatear dos dígitos
  hours = hours < 10 ? '0' + hours : hours;
  minutes = minutes < 10 ? '0' + minutes : minutes;
  
  clock.textContent = `${hours}:${minutes}`;
}

// --- INICIALIZACIÓN ---
document.addEventListener('DOMContentLoaded', () => {
  // Aplicar idioma guardado
  if (typeof applyTranslations === 'function') applyTranslations();

  // Configurar icono de Lucide
  lucide.createIcons();

  // Iniciar Reloj del Status Bar
  updateClock();
  setInterval(updateClock, 1000);

  // Sembrar por defecto local si estamos en demo
  if (dbConfig.isDemo) {
    localDb.initDefaults();
  }

  // Controlar si hay sesión activa para saltearse splash
  if (currentUser) {
    navigateTo('screen-home');
  } else {
    navigateTo('screen-welcome');
  }
});

// --- LÓGICA DE MODO OFFLINE ---

let isNetworkOnline = true; // Estado de red simulado de la app

// Cambiar modo de red (online / offline)
function toggleNetworkMode(isOnline) {
  isNetworkOnline = isOnline;
  
  const circle = document.getElementById('network-icon-circle');
  const icon = document.getElementById('network-icon');
  const label = document.getElementById('network-status-label');
  const desc = document.getElementById('network-status-desc');
  const btnSend = document.getElementById('btn-send-offline');
  const checkbox = document.getElementById('network-toggle-checkbox');
  
  if (checkbox) checkbox.checked = isOnline;

  if (isOnline) {
    if (circle) circle.classList.remove('offline');
    if (icon) icon.setAttribute('data-lucide', 'wifi');
    if (label) label.textContent = 'Estado: En Línea';
    if (desc) desc.textContent = 'Conexión activa con el servidor';
    if (btnSend) {
      btnSend.innerHTML = '<i data-lucide="send"></i> Enviar y Sincronizar';
    }
    showToast('¡Modo en línea activado! Sincronizando consultas...', 'success');
    
    // Al pasar a online, sincronizamos automáticamente las consultas pendientes
    syncPendingConsults();
  } else {
    if (circle) circle.classList.add('offline');
    if (icon) icon.setAttribute('data-lucide', 'wifi-off');
    if (label) label.textContent = 'Estado: Fuera de Línea';
    if (desc) desc.textContent = 'Trabajando en modo local (sin internet)';
    if (btnSend) {
      btnSend.innerHTML = '<i data-lucide="save"></i> Guardar en Pendientes';
    }
    showToast('Modo fuera de línea activado. Las consultas se guardarán localmente.', 'info');
  }
  
  lucide.createIcons();
}

// Inicializar la pantalla Offline
function initOfflineScreen() {
  if (!currentUser) return;
  
  // Sincronizar UI del toggle con la variable de estado
  toggleNetworkMode(isNetworkOnline);
  
  // Renderizar la lista de pendientes
  renderPendingConsults();
}

// Obtener consultas pendientes del usuario desde localStorage
function getPendingConsults() {
  if (!currentUser) return [];
  const key = `medi_pending_consults_${currentUser.id}`;
  const raw = localStorage.getItem(key);
  if (raw) {
    try { return JSON.parse(raw); } catch (e) {}
  }
  return [];
}

// Guardar consultas pendientes
function savePendingConsults(list) {
  if (!currentUser) return;
  const key = `medi_pending_consults_${currentUser.id}`;
  localStorage.setItem(key, JSON.stringify(list));
}

// Renderizar lista en la pantalla
function renderPendingConsults() {
  const list = getPendingConsults();
  const listContainer = document.getElementById('pending-consults-list');
  const badge = document.getElementById('pending-count-badge');
  
  if (badge) badge.textContent = list.length;
  
  if (!listContainer) return;
  
  if (list.length === 0) {
    listContainer.innerHTML = '<p style="font-size:12px;color:var(--text-light);text-align:center;padding:12px 0;">No tienes consultas pendientes de sincronizar.</p>';
    return;
  }
  
  listContainer.innerHTML = list.map(item => `
    <div class="pending-item">
      <div class="pending-item-header">
        <span class="pending-item-date">${item.date}</span>
        <span class="pending-item-status ${item.synced ? 'synced' : 'unsynced'}">
          ${item.synced ? 'Sincronizado' : 'Pendiente'}
        </span>
      </div>
      <p class="pending-item-desc">${item.symptoms}</p>
    </div>
  `).join('');
}

// Enviar consulta (o guardarla si está offline)
async function sendOfflineConsult() {
  const textarea = document.getElementById('offline-symptoms');
  if (!textarea) return;
  
  const symptoms = textarea.value.trim();
  if (!symptoms) {
    showToast('Por favor describe tus síntomas antes de enviar.', 'error');
    return;
  }
  
  const newConsult = {
    id: Date.now(),
    symptoms: symptoms,
    date: new Date().toLocaleString('es-PE'),
    synced: false
  };
  
  const list = getPendingConsults();
  
  if (isNetworkOnline) {
    // Si está online, se "sincroniza" inmediatamente
    newConsult.synced = true;
    list.unshift(newConsult);
    savePendingConsults(list);
    showToast('Consulta enviada y sincronizada correctamente.', 'success');
  } else {
    // Si está offline, queda guardada pendiente de sincronización
    list.unshift(newConsult);
    savePendingConsults(list);
    showToast('Consulta guardada localmente en la cola de pendientes.', 'info');
  }
  
  textarea.value = '';
  renderPendingConsults();
}

// Sincronizar todas las consultas pendientes al volver a online
async function syncPendingConsults() {
  const list = getPendingConsults();
  let hasUnsynced = false;
  
  const updatedList = list.map(item => {
    if (!item.synced) {
      item.synced = true;
      hasUnsynced = true;
    }
    return item;
  });
  
  if (hasUnsynced) {
    savePendingConsults(updatedList);
    // Simular pequeña latencia de sincronización para feedback visual
    setTimeout(() => {
      renderPendingConsults();
      showToast('¡Todas las consultas locales han sido sincronizadas con el servidor!', 'success');
    }, 1000);
  }
}

