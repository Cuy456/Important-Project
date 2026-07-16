/* ==========================================================================
   MEDIYA — SISTEMA DE INTERNACIONALIZACIÓN (i18n)
   Idiomas: Español (es), English (en), Aymara (ay), Runasimi/Quechua (qu)
   ========================================================================== */

const TRANSLATIONS = {
  es: {
    // Home
    greet: 'Hola,', healthProtected: 'Tu salud está protegida',
    dbLocal: 'Modo Demo (Base de datos local)', dbCloud: 'Conectado a Turso Cloud',
    todaySlots: 'Cupos disponibles hoy', district: 'San Juan de Lurigancho',
    slotsOf: 'de', menuTitle: '¿Qué deseas hacer hoy?',
    bookAppt: 'Agendar Cita con Médicos', bookDesc: 'Busca un especialista y reserva una videoconsulta de inmediato.',
    medicines: 'Medicamentos Recetados', medDesc: 'Revisa tus recetas activas, dosis indicadas y descárgalas.',
    nextConsult: 'Próxima Consulta', noAppts: 'No tienes citas programadas por el momento.',
    // Nav
    navHome: 'Inicio', navCitas: 'Citas', navRecetas: 'Recetas', navCuenta: 'Cuenta',
    // Doctors
    selectDoctor: 'Seleccionar Médico', searchPlaceholder: 'Buscar por médico o especialidad...',
    searchDesc: 'Selecciona una especialidad o busca por nombre del especialista.',
    knowMore: 'Conoce más', opinions: 'opiniones',
    // Booking
    bookScreen: 'Agendar Cita', selectDay: 'Selecciona un Día',
    calDesc: 'Selecciona una fecha disponible en el calendario.', selectTime: 'Selecciona una Hora',
    confirmAppt: 'Confirmar Cita Médica',
    // Settings
    manageAccount: 'Manejar Cuenta', myAccount: 'Mi Cuenta', medHistory: 'Historial', points: 'Puntos',
    accountDesc: 'Actualiza tus datos de contacto y seguridad del paciente.',
    fullName: 'Nombre Completo', fullNameRO: 'Nombre Completo (Solo lectura)',
    dni: 'DNI', dniRO: 'DNI (Solo lectura)', email: 'Correo Electrónico', phone: 'Número de Teléfono',
    newPass: 'Nueva Contraseña (dejar en blanco para no cambiar)', saveChanges: 'Guardar Cambios',
    logout: 'Cerrar Sesión del Paciente',
    // Medical history passport
    medPassport: 'Pasaporte Médico', medId: 'ID Médico', bloodType: 'Tipo de Sangre',
    healthCenter: 'Centro de Salud', allergies: 'Alergias Conocidas', chronic: 'Enfermedades Crónicas',
    activeMeds: 'Medicamentos Activos', surgeries: 'Cirugías Previas', saveHistory: 'Guardar Historial',
    qrHint: 'El médico puede escanear este QR para acceder al historial clínico',
    editHistory: 'Editar Historial', noInfo: 'Sin información registrada',
    // Points
    pointsDesc: 'Acumula puntos con cada cita y canjealos por descuentos.',
    yourPoints: 'Tus Puntos', perAppt: '+20 pts\npor cita',
    progressTitle: 'Progreso hacia descuento', discountHint: 'Completa la barra para obtener un 50% de descuento en tu próxima cita',
    discountReady: '¡Descuento disponible!', discountTap: 'Toca la barra para canjear tu 50% de descuento.',
    historyTitle: 'Historial de Puntos', noPoints: 'Aun no tienes puntos. ¡Agenda tu primera cita!',
    // Payment
    payConsult: 'Pago de Consulta', payCard: 'Tarjeta', payYape: 'Yape',
    cardName: 'Nombre en la Tarjeta', cardNumber: 'Número de Tarjeta', expiry: 'Vencimiento',
    cvv: 'CVV', sslNote: 'Pago cifrado con tecnología SSL/TLS 256-bit',
    payConfirm: 'Pagar y Confirmar Cita', yapeTitle: 'Transferir por Yape',
    yapeSub: 'Pago móvil rápido y seguro', yapeNumber: 'Número de Yape',
    yapeStep1: 'Abre tu app de Yape en tu celular.',
    yapeStep2: 'Busca el número +51 994 677 070 y realiza la transferencia.',
    yapeStep3: 'Presiona el botón de abajo para confirmar.',
    yapeDone: 'Ya Realicé el Pago por Yape',
    recetasMuyBien: '¡Muy bien!',
    recetasVacio: 'no tienes ninguna receta pendiente',
    offlineTitle: 'Consultas Offline',
    offlineDesc: 'Escribe tus síntomas sin conexión y sincronízalos después.',
  },
  en: {
    greet: 'Hello,', healthProtected: 'Your health is protected',
    dbLocal: 'Demo Mode (Local database)', dbCloud: 'Connected to Turso Cloud',
    todaySlots: 'Available slots today', district: 'San Juan de Lurigancho',
    slotsOf: 'of', menuTitle: 'What would you like to do today?',
    bookAppt: 'Book Appointment', bookDesc: 'Find a specialist and book a video consultation now.',
    medicines: 'Prescribed Medicines', medDesc: 'Review your active prescriptions and download them.',
    nextConsult: 'Next Appointment', noAppts: 'You have no appointments scheduled.',
    navHome: 'Home', navCitas: 'Appointments', navRecetas: 'Prescriptions', navCuenta: 'Account',
    selectDoctor: 'Select Doctor', searchPlaceholder: 'Search by doctor or specialty...',
    searchDesc: 'Select a specialty or search by specialist name.',
    knowMore: 'Learn more', opinions: 'reviews',
    bookScreen: 'Book Appointment', selectDay: 'Select a Day',
    calDesc: 'Select an available date on the calendar.', selectTime: 'Select a Time',
    confirmAppt: 'Confirm Appointment',
    manageAccount: 'Manage Account', myAccount: 'My Account', medHistory: 'History', points: 'Points',
    accountDesc: 'Update your contact and security information.',
    fullName: 'Full Name', fullNameRO: 'Full Name (Read only)',
    dni: 'ID Number', dniRO: 'ID Number (Read only)', email: 'Email Address', phone: 'Phone Number',
    newPass: 'New Password (leave blank to keep current)', saveChanges: 'Save Changes',
    logout: 'Log Out',
    medPassport: 'Medical Passport', medId: 'Medical ID', bloodType: 'Blood Type',
    healthCenter: 'Health Center', allergies: 'Known Allergies', chronic: 'Chronic Conditions',
    activeMeds: 'Active Medications', surgeries: 'Previous Surgeries', saveHistory: 'Save History',
    qrHint: 'Doctor can scan this QR to access your clinical records',
    editHistory: 'Edit History', noInfo: 'No information recorded',
    pointsDesc: 'Earn points for each appointment and redeem for discounts.',
    yourPoints: 'Your Points', perAppt: '+20 pts\nper appt',
    progressTitle: 'Progress toward discount', discountHint: 'Complete the bar to get 50% off your next visit',
    discountReady: 'Discount available!', discountTap: 'Tap the bar to redeem your 50% discount.',
    historyTitle: 'Points History', noPoints: 'No points yet. Book your first appointment!',
    payConsult: 'Consultation Payment', payCard: 'Card', payYape: 'Yape',
    cardName: 'Name on Card', cardNumber: 'Card Number', expiry: 'Expiry',
    cvv: 'CVV', sslNote: 'Payment encrypted with SSL/TLS 256-bit technology',
    payConfirm: 'Pay and Confirm Appointment', yapeTitle: 'Transfer via Yape',
    yapeSub: 'Fast and secure mobile payment', yapeNumber: 'Yape Number',
    yapeStep1: 'Open your Yape app on your phone.',
    yapeStep2: 'Search for +51 994 677 070 and make the transfer.',
    yapeStep3: 'Press the button below to confirm payment.',
    yapeDone: 'I Already Paid via Yape',
    recetasMuyBien: 'Great!',
    recetasVacio: 'you have no pending prescriptions',
    offlineTitle: 'Offline Consultations',
    offlineDesc: 'Write down symptoms without connection and sync them later.',
  },
  ay: {
    // Aymara
    greet: 'Waliki,', healthProtected: 'Jiwasäta saluda uñjiri',
    dbLocal: 'Demo ukan (jankhuña tantachawi)', dbCloud: 'Turso Cloud uñjiri',
    todaySlots: 'Jichha uru tantachawinak', district: 'San Juan de Lurigancho',
    slotsOf: 'aka', menuTitle: '¿Kunas lurasiñä munsta?',
    bookAppt: 'Médico uñjaña', bookDesc: 'Médico maskiriw, video parlawi apnaqaña.',
    medicines: 'Jamp\'i churata', medDesc: 'Jamp\'i amuyata uñjiriw.',
    nextConsult: 'Qapha uñjaña', noAppts: 'Janiw tantachawinaks utjkiti.',
    navHome: 'Uta', navCitas: 'Tantacha', navRecetas: 'Jamp\'i', navCuenta: 'Jaqi',
    selectDoctor: 'Médico achikata', searchPlaceholder: 'Médico utji maskiña...',
    searchDesc: 'Especialidad achikata utji médico utji maskiñ.',
    knowMore: 'Askinaka uñjaña', opinions: 'yaticha',
    bookScreen: 'Médico uñjaña', selectDay: 'Uru achikata',
    calDesc: 'Uru ukan achikata.', selectTime: 'Hora achikata',
    confirmAppt: 'Tantacha checkakipaña',
    manageAccount: 'Cuenta uñjiri', myAccount: 'Nayän Cuenta', medHistory: 'Salud', points: 'Puntos',
    accountDesc: 'Datos amuyata uñjiriw.',
    fullName: 'Sutip jutjawi', fullNameRO: 'Sutip jutjawi (leer solamente)',
    dni: 'DNI', dniRO: 'DNI (leer solamente)', email: 'Correo', phone: 'Ukan phayñi',
    newPass: 'Juk\'a contrasena (saräkiñ)', saveChanges: 'Guardar',
    logout: 'Lluqsiña',
    medPassport: 'Salud Pasaporte', medId: 'ID Médico', bloodType: 'Ch\'axwa',
    healthCenter: 'Centro salud', allergies: 'Alergia utji', chronic: 'Usuru',
    activeMeds: 'Jamp\'i', surgeries: 'Operación', saveHistory: 'Guardar',
    qrHint: 'Médico QR ukan salud uñjaña',
    editHistory: 'Uñjkataña', noInfo: 'Janiw arsuñkiti',
    pointsDesc: 'Puntos jach\'añani, descuento apsuña.',
    yourPoints: 'Nayän Puntos', perAppt: '+20 pts\ntantacha',
    progressTitle: 'Descuento uñjaña', discountHint: 'Phuqhata 50% descuento apsuña',
    discountReady: '¡Descuento utji!', discountTap: 'Uka chimpuña 50% descuento apsuña.',
    historyTitle: 'Puntos yaticha', noPoints: 'Janiw puntosnaks. Médico uñjaña!',
    payConsult: 'Pagaña', payCard: 'Tarjeta', payYape: 'Yape',
    cardName: 'Sutipa tarjeta', cardNumber: 'Tarjeta número', expiry: 'Fecha',
    cvv: 'CVV', sslNote: 'Pago cifrado SSL/TLS 256-bit',
    payConfirm: 'Pagar uñjaña', yapeTitle: 'Yape uñjaña',
    yapeSub: 'Ukan phayñi pagaña', yapeNumber: 'Yape número',
    yapeStep1: 'Yape app juk\'ukiña.',
    yapeStep2: '+51 994 677 070 maskiriw, pagaña.',
    yapeStep3: 'Ukhamaraki checkakipaña.',
    yapeDone: 'Yape uñjataña',
    recetasMuyBien: 'Waliki!',
    recetasVacio: 'janiw jamp\'i pendientes utjkiti',
    offlineTitle: 'Offline Tantachawi',
    offlineDesc: 'Uru usuru maskataña, syncing juk\'ukiña.',
  },
  qu: {
    // Runasimi (Quechua)
    greet: 'Rimaykullayki,', healthProtected: 'Qam kallpaykit waqaychasqa',
    dbLocal: 'Demo ñiqin (llaqtayuq tantachiy)', dbCloud: 'Turso Cloud huñusqa',
    todaySlots: 'Kunan punchaw kamachiykuna', district: 'San Juan de Lurigancho',
    slotsOf: 'imaymana', menuTitle: '¿Imatataq ruranki munanki?',
    bookAppt: 'Hamawt\'ata taripaña', bookDesc: 'Hampiq maskiy, qhari-qarquy taripaypim.',
    medicines: 'Hampiq qurasqakuna', medDesc: 'Qura riqsichiykita qaway.',
    nextConsult: 'Hamuq taripayta', noAppts: 'Manas taripaykichu kasqa.',
    navHome: 'Wasiy', navCitas: 'Taripaykuna', navRecetas: 'Qura', navCuenta: 'Riqsiychiy',
    selectDoctor: 'Hampiq akllay', searchPlaceholder: 'Hampiq utaq especialidad maskiy...',
    searchDesc: 'Especialidad akllay utaq hampiq sutipi maskiy.',
    knowMore: 'Astawan yachay', opinions: 'parlaykuna',
    bookScreen: 'Taripayta ruraquy', selectDay: 'Punchaw akllay',
    calDesc: 'Kallaripaq punchawta rikuy.', selectTime: 'Hora akllay',
    confirmAppt: 'Taripayta checkaniy',
    manageAccount: 'Cuenta qhawakuy', myAccount: 'Noqaq Cuentay', medHistory: 'Qhawakuy', points: 'Puntos',
    accountDesc: 'Qam qhawakuykiyta musuqchay.',
    fullName: 'Sutiy', fullNameRO: 'Sutiy (leer solamente)',
    dni: 'DNI', dniRO: 'DNI (leer solamente)', email: 'Correo', phone: 'Llamkaq chaskiy',
    newPass: 'Musuq contraseña (manas tukuy)', saveChanges: 'Waqaychay',
    logout: 'Lluqsiy',
    medPassport: 'Hampiy Pasaporte', medId: 'ID Médico', bloodType: 'Yawar tipo',
    healthCenter: 'Hampiy wasiy', allergies: 'Alergiakuna', chronic: 'Unquy',
    activeMeds: 'Qurakuna', surgeries: 'Operaciones', saveHistory: 'Waqaychay',
    qrHint: 'Hampiq QR scaneaspa qhawakuyta rikuyta atinmi',
    editHistory: 'Qhawakuy musuqchay', noInfo: 'Manas yachachasqachu',
    pointsDesc: 'Taripaykuna ruwaspa puntos huñuy, descuentota taripaña.',
    yourPoints: 'Noqaq Punktuykuna', perAppt: '+20 pts\ntaripaymanta',
    progressTitle: 'Descuento hawapi puriy', discountHint: '100 puntos tukuypi 50% descuento tariy',
    discountReady: '¡Descuento tarisqa!', discountTap: 'Barrata tuyurispa 50% descuento hapiy.',
    historyTitle: 'Punktuykuna kamachiy', noPoints: 'Manas punktuyukichu. Hampiqta taripaña!',
    payConsult: 'Pagakuy', payCard: 'Tarjeta', payYape: 'Yape',
    cardName: 'Sutiyki tarjetapi', cardNumber: 'Tarjeta numer', expiry: 'Puchukay fecha',
    cvv: 'CVV', sslNote: 'Pago cifrado SSL/TLS 256-bit',
    payConfirm: 'Pagay arinanay', yapeTitle: 'Yape kachaniy',
    yapeSub: 'Usqhay seguro pagakuy', yapeNumber: 'Yape número',
    yapeStep1: 'Yape app kichariy.',
    yapeStep2: '+51 994 677 070 maskiy, paganiy.',
    yapeStep3: 'Ukumanta botonpi tiyay.',
    yapeDone: 'Yape pagataña',
    recetasMuyBien: 'Allinmi!',
    recetasVacio: 'manas qura pendientes kanchu',
    offlineTitle: 'Offline Taripayta',
    offlineDesc: 'Qam unqusqaykita qillqariy, syncarichiy qhipata.',
  }
};

// Idioma activo
let currentLang = localStorage.getItem('medi_lang') || 'es';

// Obtener texto traducido
function t(key) {
  return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) ||
         (TRANSLATIONS['es'] && TRANSLATIONS['es'][key]) || key;
}

// Aplicar todas las traducciones al DOM
function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const attr = el.getAttribute('data-i18n-attr');
    if (attr) {
      el.setAttribute(attr, t(key));
    } else {
      el.textContent = t(key);
    }
  });

  // Actualizar selector de idioma
  const sel = document.getElementById('lang-selector');
  if (sel) sel.value = currentLang;
}

// Cambiar idioma
function changeLang(lang) {
  currentLang = lang;
  localStorage.setItem('medi_lang', lang);
  applyTranslations();
  if (typeof onLanguageChanged === 'function') {
    onLanguageChanged();
  }
}
