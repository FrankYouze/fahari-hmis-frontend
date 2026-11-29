// Comprehensive mock data for Fahari HMIS
// Models: Tenants, Users, Departments, Patients, Visits, Tasks, Vitals, Diagnoses, Services, Pharmacy, Billing, NHIF Claims, Inventory, Accounting

export const initialTenant = {
  id: 1,
  name: "Fahari National Hospital",
  code: "FNH-001",
  account_id: "SC9408",
  active_days_remaining: 350,
  facility_code: "101102077629",
  currency: "TZS",
  logo: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=150&q=80"
};

export const initialDepartments = [
  { id: 'reception', name: 'Reception', code: 'REC', type: 'reception', count: 12 },
  { id: 'nurse_opd', name: 'Nurse OPD', code: 'NUR-OPD', type: 'nursing', count: 8 },
  { id: 'nurse_dressing', name: 'Nurse Dressing', code: 'NUR-DRS', type: 'nursing', count: 3 },
  { id: 'nurse_injection', name: 'Nurse Injection', code: 'NUR-INJ', type: 'nursing', count: 4 },
  { id: 'doctors', name: 'Doctors (OPD)', code: 'DOC', type: 'doctor', count: 15 },
  { id: 'laboratory', name: 'Health Laboratory', code: 'LAB', type: 'diagnostic', count: 7 },
  { id: 'radiology', name: 'Radiology Centre', code: 'RAD', type: 'diagnostic', count: 5 },
  { id: 'theatre', name: 'Operation Theatre', code: 'THE', type: 'surgical', count: 2 },
  { id: 'pharmacy', name: 'Pharmacy & Stocks', code: 'PHAR', type: 'pharmacy', count: 9 },
  { id: 'cashier', name: 'Cashier & Billing', code: 'CASH', type: 'finance', count: 6 },
  { id: 'inpatient', name: 'Inpatient Centre (Wards)', code: 'IPD', type: 'ward', count: 24 },
  { id: 'nhif_claims', name: 'NHIF & Claim Control', code: 'NHIF', type: 'insurance', count: 18 },
  { id: 'dental', name: 'Dental Clinic', code: 'DENT', type: 'specialist', count: 3 },
  { id: 'eye', name: 'Eye Clinic (Ophthalmology)', code: 'EYE', type: 'specialist', count: 2 },
  { id: 'physiotherapy', name: 'Physiotherapy', code: 'PHY', type: 'specialist', count: 2 },
  { id: 'echo', name: 'Echocardiogram (Echo)', code: 'ECHO', type: 'specialist', count: 1 },
  { id: 'inventory_purchasing', name: 'Inventory & Purchases', code: 'INV', type: 'accounting', count: 0 },
  { id: 'requisition', name: 'Utilities Requisition', code: 'REQ', type: 'accounting', count: 4 },
  { id: 'reports', name: 'MTUHA & HMIS Reports', code: 'REP', type: 'reporting', count: 0 },
  { id: 'settings', name: 'Hospital Settings', code: 'SET', type: 'admin', count: 0 },
];

export const initialUsers = [
  { id: 1, name: "Bernadeta Mshanga", role: "Hospital Admin", department: "ADMIN", login: "0715729597", qualification: "Administrator", signature: "B. Mshanga (Admin)" },
  { id: 2, name: "Jamaa Maridadi", role: "Chief Receptionist", department: "RECEPTION", login: "0621457469", qualification: "Medical Assistant", signature: "J. Maridadi" },
  { id: 3, name: "Nengepeta Mtawa", role: "Senior Triage Nurse", department: "NURSE", login: "0766112233", qualification: "Registered Nurse", signature: "N. Mtawa (RN)" },
  { id: 4, name: "Frank Mkude", role: "Ward Inpatient Nurse", department: "NURSE", login: "0768991122", qualification: "Registered Nurse", signature: "F. Mkude (RN)" },
  { id: 5, name: "Dr. Stanslaus Nsemiwe", role: "Lead Medical Doctor", department: "DOCTORS", login: "0766787878", qualification: "M.D", registration: "SM00054", signature: "Dr. S. Nsemiwe M.D" },
  { id: 6, name: "Dr. Betty Mushi", role: "Physician & Specialist", department: "DOCTORS", login: "0784112233", qualification: "M.D / Internal Med", registration: "SM00089", signature: "Dr. B. Mushi M.D" },
  { id: 7, name: "Ngosha Jamali", role: "Senior Lab Technologist", department: "LABORATORY", login: "0788999000", qualification: "BSc Health Laboratory", signature: "N. Jamali (Lab)" },
  { id: 8, name: "Yekonia Mkude", role: "Radiographer", department: "RADIOLOGY", login: "0765121212", qualification: "Medical Imaging Tech", registration: "7657", signature: "Y. Mkude" },
  { id: 9, name: "Kamongo Kamongo", role: "Chief Pharmacist", department: "PHARMACY", login: "0769989898", qualification: "B.Pharm", signature: "K. Kamongo (Pharm)" },
  { id: 10, name: "Judith Magere", role: "Lead Cashier", department: "CASHIER", login: "0654032540", qualification: "Accountant", signature: "J. Magere (Cash)" },
  { id: 11, name: "Dr. Jackson Robert", role: "Dental Surgeon", department: "DENTAL", login: "0713334455", qualification: "DDS", signature: "Dr. J. Robert (DDS)" },
  { id: 12, name: "Dr. Rugilae Mkude", role: "Ophthalmologist", department: "EYE", login: "0755990011", qualification: "M.D (Ophthalmology)", signature: "Dr. R. Mkude" },
];

export const initialCreditorCompanies = [
  { id: 1, company_number: "43 05 21", name: "TRINITY HOLDING LTD", phone: "0745296630", address: "Kinondoni, Dar es Salaam", reg_date: "2021-05-07", status: "Active" },
  { id: 2, company_number: "43 05 22", name: "NATIONAL HOUSING CORP", phone: "0755123456", address: "Upanga, Dar es Salaam", reg_date: "2021-05-10", status: "Active" },
  { id: 3, company_number: "43 05 23", name: "TANZANIA PORTS AUTHORITY", phone: "0766789012", address: "Kurasini, Dar es Salaam", reg_date: "2021-05-12", status: "Active" },
];

export const initialPatients = [
  {
    id: 1,
    mrn: "4 05 21",
    visit_id: 38,
    first_name: "CLAUDIA",
    middle_name: "KAMILI",
    last_name: "KOMBE",
    full_name: "CLAUDIA KAMILI KOMBE",
    age: "24 Years",
    gender: "Female",
    phone: "0755297783",
    payer_type: "UNINSURED",
    insurance_name: "UNINSURED",
    membership_no: "-",
    company_name: "-",
    priority: "Normal",
    dob: "1997-04-12",
    address: "Mbezi Beach, Dar es Salaam",
    reg_date: "2021-05-09",
    current_dept: "DOCTORS",
    assigned_to: "Dr. Betty Mushi",
    status: "In Progress",
    is_admitted: false
  },
  {
    id: 2,
    mrn: "3 05 21",
    visit_id: 39,
    first_name: "REHEMA",
    middle_name: "JOHN",
    last_name: "SHAYO",
    full_name: "REHEMA JOHN SHAYO",
    age: "14 Years",
    gender: "Female",
    phone: "0766112244",
    payer_type: "NHIF",
    insurance_name: "NHIF",
    membership_no: "101102077629",
    authorization_no: "850122007753",
    company_name: "TRINITY HOLDING LTD",
    priority: "Normal",
    dob: "2007-08-20",
    address: "Sinza, Dar es Salaam",
    reg_date: "2021-05-09",
    current_dept: "PHARMACY",
    assigned_to: "Kamongo Kamongo",
    status: "In Progress",
    is_admitted: false
  },
  {
    id: 3,
    mrn: "27 05 21",
    visit_id: 124,
    first_name: "MENDY",
    middle_name: "OBLAK",
    last_name: "KAHN",
    full_name: "MENDY OBLAK KAHN",
    age: "13 Days",
    gender: "Male",
    phone: "0718556677",
    payer_type: "UNINSURED",
    insurance_name: "UNINSURED",
    membership_no: "-",
    company_name: "-",
    priority: "Priority",
    dob: "2021-05-01",
    address: "Ilala, Dar es Salaam",
    reg_date: "2021-05-14",
    current_dept: "CASHIER",
    assigned_to: "Judith Magere",
    status: "Waiting Payment",
    is_admitted: false
  },
  {
    id: 4,
    mrn: "9 05 21",
    visit_id: 21,
    first_name: "ABBAS",
    middle_name: "HASSAN",
    last_name: "MKUDE",
    full_name: "ABBAS HASSAN MKUDE",
    age: "31 Years",
    gender: "Male",
    phone: "0754889900",
    payer_type: "NHIF",
    insurance_name: "NHIF",
    membership_no: "101102077629",
    authorization_no: "250122011020",
    company_name: "NATIONAL HOUSING CORP",
    priority: "Normal",
    dob: "1990-02-14",
    address: "Mwenge, Dar es Salaam",
    reg_date: "2021-05-11",
    current_dept: "LABORATORY",
    assigned_to: "Ngosha Jamali",
    status: "Pending Tests",
    is_admitted: false
  },
  {
    id: 5,
    mrn: "29 05 21",
    visit_id: 132,
    first_name: "JERRY",
    middle_name: "P",
    last_name: "BUBERWA",
    full_name: "JERRY P BUBERWA",
    age: "31 Years",
    gender: "Male",
    phone: "0788334455",
    payer_type: "NHIF",
    insurance_name: "NHIF",
    membership_no: "101102077629",
    authorization_no: "450122010980",
    company_name: "TANZANIA PORTS AUTHORITY",
    priority: "Normal",
    dob: "1990-11-03",
    address: "Mikocheni, Dar es Salaam",
    reg_date: "2021-05-15",
    current_dept: "RADIOLOGY",
    assigned_to: "Yekonia Mkude",
    status: "In Progress",
    is_admitted: false
  },
  {
    id: 6,
    mrn: "7 05 21",
    visit_id: 88,
    first_name: "TIMO",
    middle_name: "C",
    last_name: "WERNER",
    full_name: "TIMO C WERNER",
    age: "20 Years",
    gender: "Male",
    phone: "0755001122",
    payer_type: "NHIF",
    insurance_name: "NHIF",
    membership_no: "101102077629",
    authorization_no: "990122044812",
    company_name: "TRINITY HOLDING LTD",
    priority: "Normal",
    dob: "2001-03-10",
    address: "Kariakoo, Dar es Salaam",
    reg_date: "2021-05-09",
    current_dept: "INPATIENT",
    assigned_to: "Frank Mkude",
    status: "Admitted",
    is_admitted: true,
    ward_name: "MEDICAL WARD GENERAL",
    room_name: "Room 104",
    bed_name: "Bed 02"
  },
  {
    id: 7,
    mrn: "28 05 21",
    visit_id: 127,
    first_name: "SHEDRACK",
    middle_name: "ABIAS",
    last_name: "MKUDE",
    full_name: "SHEDRACK ABIAS MKUDE",
    age: "28 Years",
    gender: "Male",
    phone: "0767223344",
    payer_type: "NHIF",
    insurance_name: "NHIF",
    membership_no: "101102077629",
    authorization_no: "110122033990",
    company_name: "TRINITY HOLDING LTD",
    priority: "Normal",
    dob: "1993-06-25",
    address: "Kinondoni, Dar es Salaam",
    reg_date: "2021-05-15",
    current_dept: "THEATRE",
    assigned_to: "Dr. Stanslaus Nsemiwe",
    status: "In Surgery",
    is_admitted: true,
    ward_name: "SURGICAL WARD PRIVATE",
    room_name: "Private Suite 1",
    bed_name: "Bed A"
  }
];

export const initialVitals = [
  {
    patient_id: 1,
    visit_id: 38,
    date: "2021-05-12 08:30",
    bp: "120/80",
    weight: "58 kg",
    temp: "37.2 °C",
    pulse: "76 bpm",
    respiration: "18 /min",
    spo2: "99%",
    comment: "Patient complains of severe headaches and fatigue.",
    recorded_by: "Nengepeta Mtawa"
  },
  {
    patient_id: 2,
    visit_id: 39,
    date: "2021-05-12 09:15",
    bp: "110/70",
    weight: "44 kg",
    temp: "38.5 °C",
    pulse: "94 bpm",
    respiration: "22 /min",
    spo2: "97%",
    comment: "Fever and chills for 3 days. Ordered malaria smear.",
    recorded_by: "Nengepeta Mtawa"
  },
  {
    patient_id: 4,
    visit_id: 21,
    date: "2021-05-11 04:44",
    bp: "135/85",
    weight: "74 kg",
    temp: "36.8 °C",
    pulse: "72 bpm",
    respiration: "16 /min",
    spo2: "98%",
    comment: "Routine check-up vitals recorded.",
    recorded_by: "Frank Mkude"
  }
];

export const initialMedicalHistories = [
  {
    patient_id: 1,
    visit_id: 38,
    doctor: "Dr. Betty Mushi",
    date: "2021-05-12 09:00",
    attended_hospital_this_year: "YES",
    notes: "Severe headache for more than a week. Throbbing pain, photophobia, mild nausea. No neck stiffness. Sleep deprivation noted.",
    confidential: false
  },
  {
    patient_id: 2,
    visit_id: 39,
    doctor: "Dr. Stanslaus Nsemiwe",
    date: "2021-05-09 10:30",
    attended_hospital_this_year: "NO",
    notes: "Patient reports intermittent high-grade fever, body aches, loss of appetite. Suspected Plasmodium falciparum infection.",
    confidential: false
  }
];

export const initialDiagnoses = [
  {
    id: 1,
    patient_id: 1,
    visit_id: 38,
    pre_diagnosis: "T37.2 - Antimalarials and drugs acting on other blood prot",
    medical_diagnosis: "G43.9 - Migraine, unspecified",
    mtuha_diagnosis: "Non-infectious neurological diseases",
    doctor: "Dr. Betty Mushi",
    date: "2021-05-12"
  },
  {
    id: 2,
    patient_id: 2,
    visit_id: 39,
    pre_diagnosis: "B54 - Unspecified malaria",
    medical_diagnosis: "B50.9 - Plasmodium falciparum malaria, unspecified",
    mtuha_diagnosis: "Malaria confirmed (laboratory)",
    doctor: "Dr. Stanslaus Nsemiwe",
    date: "2021-05-09"
  }
];

export const initialServiceOrders = [
  {
    id: 1,
    patient_id: 1,
    patient_name: "CLAUDIA KAMILI KOMBE",
    visit_id: 38,
    department: "LABORATORY",
    service_name: "Malaria Blood Smear (B/S)",
    price: 3000,
    is_paid: true,
    is_done: true,
    result: "Negative for MP",
    recommendation: "Consider tension headache or migraine prophylaxis",
    comment: "Smear repeated twice, no parasites seen.",
    confirmed: true,
    approved: true,
    date: "2021-05-12"
  },
  {
    id: 2,
    patient_id: 1,
    patient_name: "CLAUDIA KAMILI KOMBE",
    visit_id: 38,
    department: "LABORATORY",
    service_name: "Full Blood Picture (FBP)",
    price: 10000,
    is_paid: true,
    is_done: true,
    result: "Hb: 12.8 g/dL, WBC: 6.4 x 10^9/L, Platelets: 240 x 10^9/L",
    recommendation: "Normal hematological indices",
    comment: "All parameters within normal clinical limits.",
    confirmed: true,
    approved: true,
    date: "2021-05-12"
  },
  {
    id: 3,
    patient_id: 4,
    patient_name: "ABBAS HASSAN MKUDE",
    visit_id: 21,
    department: "LABORATORY",
    service_name: "Blood Urea Nitrogen (BUN)",
    price: 8000,
    is_paid: true,
    is_done: false,
    result: "",
    recommendation: "",
    comment: "Specimen collected at 05:00 AM.",
    confirmed: false,
    approved: false,
    date: "2021-05-14"
  },
  {
    id: 4,
    patient_id: 5,
    patient_name: "JERRY P BUBERWA",
    visit_id: 132,
    department: "RADIOLOGY",
    sub_department: "X-RAY",
    service_name: "X-Ray Abdomen - KUB",
    price: 25000,
    is_paid: true,
    is_done: true,
    result: "No radio-opaque calculi visible in renal tracts. Normal bowel gas distribution.",
    recommendation: "Correlate with urinalysis",
    comment: "Good exposure quality.",
    confirmed: true,
    approved: true,
    date: "2021-05-15"
  },
  {
    id: 5,
    patient_id: 7,
    patient_name: "SHEDRACK ABIAS MKUDE",
    visit_id: 127,
    department: "THEATRE",
    service_name: "Haemorrhoidectomy",
    price: 250000,
    is_paid: true,
    is_done: true,
    result: "Excision of 3 columns completed smoothly under spinal anaesthesia.",
    recommendation: "Post-op analgesia, sitz baths, high fiber diet.",
    comment: "Minimal blood loss (<50ml). Patient stable in recovery.",
    confirmed: true,
    approved: true,
    date: "2021-05-15"
  }
];

export const initialPrescriptions = [
  {
    id: 1,
    patient_id: 1,
    visit_id: 38,
    drug_name: "Paracetamol syp [cetamol]",
    dosage: "10ml",
    frequency: "3 X 3",
    quantity: 15,
    unit_price: 5000,
    total_amount: 75000,
    is_cash_received: true,
    is_dispensed: true,
    dispensed_by: "Kamongo Kamongo",
    dispensed_at: "2021-05-12 11:30"
  },
  {
    id: 2,
    patient_id: 1,
    visit_id: 38,
    drug_name: "ALU 20/120mG Tabs adult 18pcs",
    dosage: "4 tabs stat",
    frequency: "2 X 3",
    quantity: 10,
    unit_price: 900,
    total_amount: 9000,
    is_cash_received: true,
    is_dispensed: true,
    dispensed_by: "Kamongo Kamongo",
    dispensed_at: "2021-05-12 11:30"
  },
  {
    id: 3,
    patient_id: 2,
    visit_id: 39,
    drug_name: "Amoxclav 625mg tabs [Alphaclav] 14s",
    dosage: "1 tab",
    frequency: "2 X 7",
    quantity: 10,
    unit_price: 3000,
    total_amount: 30000,
    is_cash_received: true,
    is_dispensed: false,
    dispensed_by: null,
    dispensed_at: null
  },
  {
    id: 4,
    patient_id: 2,
    visit_id: 39,
    drug_name: "Albendazole sups [elyzole] 10s",
    dosage: "400mg single dose",
    frequency: "1 X 1",
    quantity: 10,
    unit_price: 500,
    total_amount: 5000,
    is_cash_received: true,
    is_dispensed: false,
    dispensed_by: null,
    dispensed_at: null
  }
];

export const initialNHIFClaims = [
  {
    id: 1,
    folio_no: "20",
    card_no: "101102077629",
    first_name: "SUZANA",
    last_name: "MSHANGA",
    nhif_item_code: "101102077629",
    authorization_no: "850122007753",
    date: "2021-05-15 11:42:38",
    total_amount: 45000,
    status: "Success", // Success Folios (green)
    response_code: "NHIF-OK-200"
  },
  {
    id: 2,
    folio_no: "21",
    card_no: "101102077629",
    first_name: "SAFARI",
    last_name: "LONGIDO",
    nhif_item_code: "101102077629",
    authorization_no: "450122010980",
    date: "2021-05-15 12:19:46",
    total_amount: 82000,
    status: "Sent/Failed", // Orange colour
    response_code: "ERR-403: Pre-authorization expired"
  },
  {
    id: 3,
    folio_no: "22",
    card_no: "101102077629",
    first_name: "DANIEL",
    last_name: "MATABULA",
    nhif_item_code: "101102077629",
    authorization_no: "250122011020",
    date: "2021-05-15 12:20:01",
    total_amount: 32000,
    status: "New", // White colour
    response_code: "Ready for batch submit"
  }
];

export const initialStockItems = [
  { id: 1, name: "20/120mg Tabs ALU adult 24pcs", type: "Stock", category: "Tablets", cost: 150, sale_price: 200, on_hand: 450, unit: "Pcs", reorder: 50 },
  { id: 2, name: "Amoxycilline caps 250mg", type: "Stock", category: "Tablets", cost: 300, sale_price: 400, on_hand: 820, unit: "Caps", reorder: 100 },
  { id: 3, name: "Albendazole tabs [zentel]", type: "Stock", category: "Tablets", cost: 80, sale_price: 100, on_hand: 200, unit: "Tabs", reorder: 30 },
  { id: 4, name: "Accomodation Service M W G", type: "Service", category: "ACCOMODATION", cost: 0, sale_price: 10000, on_hand: 999, unit: "Night", reorder: 0 },
  { id: 5, name: "Accomodation Service M W P", type: "Service", category: "ACCOMODATION", cost: 0, sale_price: 30000, on_hand: 999, unit: "Night", reorder: 0 },
  { id: 6, name: "General Consultation Fee", type: "Service", category: "CONSULTATION FEE", cost: 0, sale_price: 8000, on_hand: 999, unit: "Encounter", reorder: 0 },
  { id: 7, name: "Injection Services", type: "Service", category: "INJECTION", cost: 0, sale_price: 2500, on_hand: 999, unit: "Session", reorder: 0 },
  { id: 8, name: "Wound Dressing (OutPatient)", type: "Service", category: "DRESSING", cost: 0, sale_price: 5000, on_hand: 999, unit: "Session", reorder: 0 },
];

export const initialInvoices = [
  {
    id: 1,
    invoice_no: "INV-119",
    patient_name: "MENDY OBLAK KAHN",
    payer_type: "UNINSURED",
    claim_number: "0",
    total_insurance: 0,
    total_cash: 84000,
    total_tax: 0,
    total_amount: 84000,
    is_paid: true,
    date: "2021-05-14",
    items: [
      { name: "Paracetamol syp [cetamol]", qty: 15, price: 5000, amount: 75000 },
      { name: "ALU 20/120mG Tabs adult", qty: 10, price: 900, amount: 9000 },
    ]
  },
  {
    id: 2,
    invoice_no: "INV-25",
    patient_name: "MENDY OBLAK KAHN",
    payer_type: "UNINSURED",
    claim_number: "0",
    total_insurance: 0,
    total_cash: 13000,
    total_tax: 0,
    total_amount: 13000,
    is_paid: true,
    date: "2021-05-14",
    items: [
      { name: "Malaria Blood Smear (B/S)", qty: 1, price: 3000, amount: 3000 },
      { name: "Full Blood Picture (FBP)", qty: 1, price: 10000, amount: 10000 },
    ]
  },
  {
    id: 3,
    invoice_no: "INV-62",
    patient_name: "CLAUDIA KAMILI KOMBE",
    payer_type: "STRATERGY",
    claim_number: "STR-88401",
    total_insurance: 115000,
    total_cash: 0,
    total_tax: 0,
    total_amount: 115000,
    is_paid: false,
    date: "2021-05-12",
    items: [
      { name: "General Consultation", qty: 1, price: 10000, amount: 10000 },
      { name: "Full Blood Picture", qty: 1, price: 15000, amount: 15000 },
      { name: "Pharmacy Prescription items", qty: 1, price: 90000, amount: 90000 },
    ]
  }
];

export const initialNotices = [
  { id: 1, date: "13-May-2021", title: "NHIF Price Update v4.2", subject: "Kindly update all dental and ultrasound bindings in the NHIF price list module.", active: true },
  { id: 2, date: "09-May-2021", title: "Shift Handover Protocol", subject: "All clinicians must use the Shift Handover button before ending evening rounds.", active: true },
  { id: 3, date: "01-May-2021", title: "Welcome to Fahari HMIS", subject: "Fahari HMIS active for Maternity, OPD, IPD, Theatre, Lab, Pharmacy & Accounting.", active: true },
];

export const initialJobFlow = [
  { id: 1, time: "08:15 AM", from: "Jamaa Maridadi", from_dept: "Reception", to_dept: "Nurse OPD", note: "Patient arrived with acute migraine symptoms. Assigned to Nurse for vitals." },
  { id: 2, time: "08:30 AM", from: "Nengepeta Mtawa", from_dept: "Nurse OPD", to_dept: "Doctors", note: "Vitals recorded: BP 120/80, Temp 37.2°C. Patient forwarded to Dr. Betty Mushi." },
  { id: 3, time: "09:05 AM", from: "Dr. Betty Mushi", from_dept: "Doctors", to_dept: "Laboratory", note: "Ordered Malaria Smear (B/S) & Full Blood Picture." },
  { id: 4, time: "10:10 AM", from: "Ngosha Jamali", from_dept: "Laboratory", to_dept: "Doctors", note: "Test results verified & approved: Negative for MP, normal FBP. File returned to Dr. Mushi." },
  { id: 5, time: "10:45 AM", from: "Dr. Betty Mushi", from_dept: "Doctors", to_dept: "Pharmacy", note: "Diagnosed Migraine (G43.9). Prescribed Paracetamol & analgesics." },
  { id: 6, time: "11:35 AM", from: "Kamongo Kamongo", from_dept: "Pharmacy", to_dept: "Reception", note: "Drugs verified and dispensed. Visit completed." },
];

export {
  initialPatients as MOCK_PATIENTS,
  initialUsers as MOCK_USERS,
  initialDepartments as MOCK_DEPARTMENTS,
  initialVitals as MOCK_VITALS,
  initialMedicalHistories as MOCK_MEDICAL_HISTORIES,
  initialDiagnoses as MOCK_DIAGNOSES,
  initialServiceOrders as MOCK_SERVICES,
  initialPrescriptions as MOCK_PRESCRIPTIONS,
  initialNotices as MOCK_NOTICES,
  initialJobFlow as MOCK_JOB_FLOW,
  initialStockItems as MOCK_STOCK_ITEMS,
  initialInvoices as MOCK_INVOICES,
  initialNHIFClaims as MOCK_NHIF_CLAIMS,
  initialCreditorCompanies as MOCK_CREDITORS
};
