// Application preferences, appointment calendar, shared toolbar, and startup.
const CURS = [['KHR', 'Cambodian Riel (KHR)'], ['USD', 'US Dollar (USD)']];
const LANGUAGES = [
  ['en', 'English'],
  ['km', 'Khmer (ភាសាខ្មែរ)'],
  ['km-en', 'Khmer + English']
];
const UI_KM = {
  'Dashboard': 'ផ្ទាំងគ្រប់គ្រង',
  'Patients': 'អ្នកជំងឺ',
  'Treatments': 'ការព្យាបាល',
  'Appointments': 'ការណាត់ជួប',
  'Queue': 'ជួរ',
  'Queue Management': 'ការគ្រប់គ្រងជួរ',
  'Dental Record': 'កំណត់ត្រាធ្មេញ',
  'Dentists': 'ទន្តបណ្ឌិត',
  'Prescriptions': 'វេជ្ជបញ្ជា',
  'Medical Prescriptions': 'វេជ្ជបញ្ជាវេជ្ជសាស្ត្រ',
  'Insurance': 'ធានារ៉ាប់រង',
  'Insurance Management': 'ការគ្រប់គ្រងធានារ៉ាប់រង',
  'Billing': 'វិក្កយបត្រ',
  'Payments': 'ការទូទាត់',
  'Expenses': 'ចំណាយ',
  'Stock': 'ស្តុក',
  'Reports': 'របាយការណ៍',
  'Personnel': 'បុគ្គលិក',
  'Imaging': 'រូបភាពវេជ្ជសាស្ត្រ',
  'Image Gallery': 'វិចិត្រសាលរូបភាព',
  'Settings': 'ការកំណត់',
  'Login': 'ចូលប្រើ',
  'Logout': 'ចាកចេញ',
  'Username': 'ឈ្មោះអ្នកប្រើប្រាស់',
  'Password': 'ពាក្យសម្ងាត់',
  'Save': 'រក្សាទុក',
  'Save All': 'រក្សាទុកទាំងអស់',
  'Cancel': 'បោះបង់',
  'Delete': 'លុប',
  'Edit': 'កែសម្រួល',
  'Actions': 'សកម្មភាព',
  'Search...': 'ស្វែងរក...',
  'Search': 'ស្វែងរក',
  'Print': 'បោះពុម្ព',
  'Download PDF': 'ទាញយក PDF',
  'Add': 'បន្ថែម',
  'New Patient': 'អ្នកជំងឺថ្មី',
  '+ New Patient': '+ អ្នកជំងឺថ្មី',
  'Patient database management': 'ការគ្រប់គ្រងទិន្នន័យអ្នកជំងឺ',
  'First name': 'នាមខ្លួន',
  'Last name': 'នាមត្រកូល',
  'Profile photo': 'រូបថតប្រវត្តិរូប',
  'PNG, JPG, or WebP. Max 2 MB.': 'PNG, JPG ឬ WebP។ ទំហំអតិបរមា 2 MB។',
  'Choose a JPG, PNG, or WebP image.': 'សូមជ្រើសរើសរូបភាព JPG, PNG ឬ WebP។',
  'Profile photos must be 2 MB or smaller.': 'រូបថតប្រវត្តិរូបត្រូវមានទំហំ 2 MB ឬតិចជាងនេះ។',
  'Could not read the selected photo.': 'មិនអាចអានរូបថតដែលបានជ្រើសរើសទេ។',
  'Profile photo must be a JPEG, PNG, or WebP image no larger than 2 MB': 'រូបថតប្រវត្តិរូបត្រូវជា JPEG, PNG ឬ WebP និងមានទំហំមិនលើស 2 MB',
  'Age': 'អាយុ',
  'Phone': 'ទូរស័ព្ទ',
  'Email': 'អ៊ីមែល',
  'Address': 'អាសយដ្ឋាន',
  'Blood type': 'ក្រុមឈាម',
  'Medical notes': 'កំណត់ចំណាំវេជ្ជសាស្ត្រ',
  'Code': 'លេខកូដ',
  'Patient': 'អ្នកជំងឺ',
  'Contact': 'ព័ត៌មានទំនាក់ទំនង',
  'Category': 'ប្រភេទ',
  'Blood': 'ឈាម',
  'Registration': 'ការចុះឈ្មោះ',
  'years': 'ឆ្នាំ',
  'ADULT': 'មនុស្សពេញវ័យ',
  'CHILD': 'កុមារ',
  'TOTAL': 'សរុប',
  'No patients yet': 'មិនទាន់មានអ្នកជំងឺទេ',
  'Treatment catalog and pricing': 'បញ្ជីការព្យាបាល និងតម្លៃ',
  'Treatment name': 'ឈ្មោះការព្យាបាល',
  'Price not set': 'មិនទាន់កំណត់តម្លៃ',
  'Set a price on a treatment before creating an invoice.': 'សូមកំណត់តម្លៃលើការព្យាបាល មុនពេលបង្កើតវិក្កយបត្រ។',
  'No treatments yet': 'មិនទាន់មានការព្យាបាលទេ',
  'General': 'ទូទៅ',
  'Estimated duration': 'រយៈពេលប៉ាន់ស្មាន',
  'Duration': 'រយៈពេល',
  'Price': 'តម្លៃ',
  'Description': 'ការពិពណ៌នា',
  '+ Add Treatment': '+ បន្ថែមការព្យាបាល',
  'Schedule and consultation management': 'ការគ្រប់គ្រងកាលវិភាគ និងការពិគ្រោះ',
  'Date': 'កាលបរិច្ឆេទ',
  'Date & Time': 'កាលបរិច្ឆេទ និងម៉ោង',
  'Time': 'ម៉ោង',
  'Dentist': 'ទន្តបណ្ឌិត',
  'Reason': 'មូលហេតុ',
  'Status': 'ស្ថានភាព',
  'scheduled': 'បានកំណត់ពេល',
  'completed': 'បានបញ្ចប់',
  'cancelled': 'បានបោះបង់',
  'List': 'បញ្ជី',
  'Calendar': 'ប្រតិទិន',
  'TODAY': 'ថ្ងៃនេះ',
  'MON': 'ចន្ទ',
  'TUE': 'អង្គារ',
  'WED': 'ពុធ',
  'THU': 'ព្រហស្បតិ៍',
  'FRI': 'សុក្រ',
  'SAT': 'សៅរ៍',
  'SUN': 'អាទិត្យ',
  'Generate Ticket': 'បង្កើតសំបុត្រ',
  '+ Generate Ticket': '+ បង្កើតសំបុត្រ',
  'Reset Queue': 'កំណត់ជួរឡើងវិញ',
  'Pending': 'កំពុងរង់ចាំ',
  'pending': 'កំពុងរង់ចាំ',
  'Called': 'បានហៅ',
  'called': 'បានហៅ',
  'Completed': 'បានបញ្ចប់',
  'Cancelled': 'បានបោះបង់',
  'No ticket': 'មិនទាន់មានសំបុត្រ',
  'Generate a ticket to start': 'បង្កើតសំបុត្រដើម្បីចាប់ផ្តើម',
  'Odontogram and treatment history': 'គំនូសតាងធ្មេញ និងប្រវត្តិការព្យាបាល',
  'Treatment History': 'ប្រវត្តិការព្យាបាល',
  'Edit Treatment Record': 'កែប្រែកំណត់ត្រាការព្យាបាល',
  'Edit treatment record': 'កែប្រែកំណត់ត្រាការព្យាបាល',
  'Treatment record updated': 'បានកែប្រែកំណត់ត្រាការព្យាបាល',
  'No treatments recorded': 'មិនទាន់មានកំណត់ត្រាការព្យាបាលទេ',
  'Choose treatments': 'ជ្រើសរើសការព្យាបាល',
  'Orthodontic items apply to the whole mouth; select teeth for other treatments.': 'ការព្យាបាលធ្មេញតម្រឹមអនុវត្តសម្រាប់មាត់ទាំងមូល; សូមជ្រើសរើសធ្មេញសម្រាប់ការព្យាបាលផ្សេងៗ។',
  'Whole-mouth treatment — no tooth selection needed': 'ការព្យាបាលមាត់ទាំងមូល — មិនចាំបាច់ជ្រើសរើសធ្មេញទេ',
  'Whole mouth': 'មាត់ទាំងមូល',
  'Apply selected treatments': 'អនុវត្តការព្យាបាលដែលបានជ្រើសរើស',
  'Select at least one treatment before choosing teeth.': 'សូមជ្រើសរើសការព្យាបាលយ៉ាងតិចមួយ មុនជ្រើសរើសធ្មេញ។',
  'Orthodontic treatments apply to the whole mouth; teeth are not needed.': 'ការព្យាបាលធ្មេញតម្រឹមអនុវត្តសម្រាប់មាត់ទាំងមូល; មិនចាំបាច់ជ្រើសរើសធ្មេញទេ។',
  'Price not set': 'មិនទាន់កំណត់តម្លៃ',
  'No treatments available': 'មិនមានការព្យាបាលទេ',
  'Select a Patient': 'ជ្រើសរើសអ្នកជំងឺ',
  'Choose a patient from the list to see their odontogram': 'ជ្រើសរើសអ្នកជំងឺពីបញ្ជី ដើម្បីមើលគំនូសតាងធ្មេញ',
  'All Statuses': 'គ្រប់ស្ថានភាព',
  'All Dates': 'គ្រប់កាលបរិច្ឆេទ',
  'Today': 'ថ្ងៃនេះ',
  'This Month': 'ខែនេះ',
  'COMPLETED': 'បានបញ្ចប់',
  'PLANNED': 'បានគ្រោងទុក',
  'URGENT': 'បន្ទាន់',
  'Care for tooth': 'ការថែទាំធ្មេញ',
  'Tooth': 'ធ្មេញ',
  'Treatment': 'ការព្យាបាល',
  'Notes': 'កំណត់ចំណាំ',
  'Dashboard': 'ផ្ទាំងគ្រប់គ្រង',
  'TOTAL PATIENTS': 'ចំនួនអ្នកជំងឺសរុប',
  'APPOINTMENTS (TODAY)': 'ការណាត់ជួប (ថ្ងៃនេះ)',
  'TOTAL REVENUE': 'ចំណូលសរុប',
  'NET PROFIT': 'ប្រាក់ចំណេញសុទ្ធ',
  'Cash Flow': 'លំហូរសាច់ប្រាក់',
  'REVENUE VS EXPENSES (CURRENT MONTH)': 'ចំណូលធៀបនឹងចំណាយ (ខែបច្ចុប្បន្ន)',
  'REVENUE': 'ចំណូល',
  'EXPENSES': 'ចំណាយ',
  'Recent Appointments': 'ការណាត់ជួបថ្មីៗ',
  'LATEST CONSULTATIONS': 'ការពិគ្រោះថ្មីៗ',
  'STOCK ALERT': 'ការជូនដំណឹងស្តុក',
  'No appointments yet': 'មិនទាន់មានការណាត់ជួបទេ',
  'Treatment catalog and pricing': 'បញ្ជីការព្យាបាល និងតម្លៃ',
  'Manage practitioners and their commissions': 'គ្រប់គ្រងអ្នកអនុវត្ត និងកម្រៃជើងសារ',
  'Specialty': 'ជំនាញ',
  'Commission (%)': 'កម្រៃជើងសារ (%)',
  'Total Commissions': 'កម្រៃជើងសារសរុប',
  '+ Add Dentist': '+ បន្ថែមទន្តបណ្ឌិត',
  'Add Dentist': 'បន្ថែមទន្តបណ្ឌិត',
  'Billing': 'វិក្កយបត្រ',
  'Manage payments and revenues': 'គ្រប់គ្រងការទូទាត់ និងចំណូល',
  '+ New Invoice': '+ វិក្កយបត្រថ្មី',
  'New Invoice': 'វិក្កយបត្រថ្មី',
  'Invoice': 'វិក្កយបត្រ',
  'Pay All': 'បង់ទាំងអស់',
  'Unpaid services': 'សេវាមិនទាន់បង់',
  'Total price': 'តម្លៃសរុប',
  'Discount all services': 'បញ្ចុះតម្លៃសេវាទាំងអស់',
  'Adjust item discounts': 'កែតម្រូវការបញ្ចុះតម្លៃតាមសេវា',
  'Apply discounts': 'អនុវត្តការបញ្ចុះតម្លៃ',
  'Discount selected services': 'បញ្ចុះតម្លៃសេវាដែលបានជ្រើសរើស',
  'Select items': 'ជ្រើសរើសសេវា',
  'Select services to discount': 'ជ្រើសរើសសេវាសម្រាប់បញ្ចុះតម្លៃ',
  'Apply selection': 'អនុវត្តជម្រើស',
  'Final total': 'តម្លៃសរុបចុងក្រោយ',
  'Previously paid': 'បានបង់រួចហើយ',
  'Remaining balance in Unpaid': 'សមតុល្យនៅសល់ដែលមិនទាន់បង់',
  'Discounts apply only when the full final total is paid.': 'ការបញ្ចុះតម្លៃអនុវត្តតែនៅពេលបង់ប្រាក់សរុបចុងក្រោយទាំងមូលប៉ុណ្ណោះ។',
  'Payment method': 'វិធីសាស្ត្រទូទាត់',
  'Payment date': 'កាលបរិច្ឆេទទូទាត់',
  'Money received': 'ប្រាក់ទទួលបាន',
  'Received by': 'អ្នកទទួលប្រាក់',
  'Confirm payment': 'បញ្ជាក់ការទូទាត់',
  'Discount must be less than the outstanding balance.': 'ការបញ្ចុះតម្លៃត្រូវតិចជាងសមតុល្យនៅសល់។',
  'Enter a valid amount received.': 'សូមបញ្ចូលចំនួនប្រាក់ទទួលបានត្រឹមត្រូវ។',
  'Enter a valid discount amount.': 'សូមបញ្ចូលចំនួនបញ្ចុះតម្លៃត្រឹមត្រូវ។',
  'Enter the payment date and who received the payment.': 'សូមបញ្ចូលកាលបរិច្ឆេទទូទាត់ និងឈ្មោះអ្នកទទួលប្រាក់។',
  'Invoice has no remaining balance': 'វិក្កយបត្រនេះមិនមានសមតុល្យនៅសល់ទេ',
  'Choose a valid payment method': 'សូមជ្រើសរើសវិធីសាស្ត្រទូទាត់ត្រឹមត្រូវ',
  'Enter a valid payment date': 'សូមបញ្ចូលកាលបរិច្ឆេទទូទាត់ត្រឹមត្រូវ',
  'Enter who received the payment': 'សូមបញ្ចូលឈ្មោះអ្នកទទួលប្រាក់',
  'Choose valid discounted services': 'សូមជ្រើសរើសសេវាបញ្ចុះតម្លៃត្រឹមត្រូវ',
  'No invoice items': 'មិនមានសេវាក្នុងវិក្កយបត្រនេះទេ',
  'Discount:': 'ការបញ្ចុះតម្លៃ៖',
  'Search treatments': 'ស្វែងរកការព្យាបាល',
  'Treatment name or category...': 'ឈ្មោះការព្យាបាល ឬប្រភេទ...',
  'No treatments match your search.': 'រកមិនឃើញការព្យាបាលដែលត្រូវនឹងការស្វែងរកទេ។',
  'Balance': 'សមតុល្យ',
  'Record Payment': 'កត់ត្រាការទូទាត់',
  'Method': 'វិធីសាស្ត្រ',
  'Cash': 'សាច់ប្រាក់',
  'Card': 'កាត',
  'Mobile Money': 'ប្រាក់តាមទូរស័ព្ទ',
  'Bank Transfer': 'ផ្ទេរប្រាក់តាមធនាគារ',
  'No invoices': 'មិនទាន់មានវិក្កយបត្រទេ',
  'Payment tracking and history': 'តាមដាន និងប្រវត្តិការទូទាត់',
  '+ Record Payment': '+ កត់ត្រាការទូទាត់',
  'No payments': 'មិនទាន់មានការទូទាត់ទេ',
  'Insurance company': 'ក្រុមហ៊ុនធានារ៉ាប់រង',
  'Policy number': 'លេខបណ្ណធានារ៉ាប់រង',
  'Coverage (%)': 'កម្រិតរ៉ាប់រង (%)',
  'Reimbursement (%)': 'សំណង (%)',
  'Coverage details': 'ព័ត៌មានលម្អិតនៃការរ៉ាប់រង',
  'Activation date': 'កាលបរិច្ឆេទចាប់ផ្តើម',
  'Expiration date (optional)': 'កាលបរិច្ឆេទផុតកំណត់ (ស្រេចចិត្ត)',
  'Insurance active': 'ធានារ៉ាប់រងសកម្ម',
  'Active': 'សកម្ម',
  'Inactive': 'អសកម្ម',
  'All': 'ទាំងអស់',
  'Medical Prescriptions': 'វេជ្ជបញ្ជាវេជ្ជសាស្ត្រ',
  "Manage your patients' prescriptions": 'គ្រប់គ្រងវេជ្ជបញ្ជារបស់អ្នកជំងឺ',
  '+ New Prescription': '+ វេជ្ជបញ្ជាថ្មី',
  'New Prescription': 'វេជ្ជបញ្ជាថ្មី',
  'Choose a patient': 'ជ្រើសរើសអ្នកជំងឺ',
  'Medications': 'ឱសថ',
  'Medication name': 'ឈ្មោះឱសថ',
  'Dosage': 'កម្រិតប្រើ',
  'Frequency': 'ប្រេកង់ប្រើ',
  'Instructions': 'ការណែនាំ',
  '+ Add medication': '+ បន្ថែមឱសថ',
  'Expenses': 'ចំណាយ',
  'Manage clinic spending': 'គ្រប់គ្រងចំណាយគ្លីនិក',
  '+ New Expense': '+ ចំណាយថ្មី',
  'Add Expense': 'បន្ថែមចំណាយ',
  'TOTAL EXPENSES': 'ចំណាយសរុប',
  'Category': 'ប្រភេទ',
  'Amount': 'ចំនួនទឹកប្រាក់',
  'Stock': 'ស្តុក',
  'Supplies and inventory management': 'គ្រប់គ្រងសម្ភារៈ និងសារពើភណ្ឌ',
  '+ New Product': '+ ផលិតផលថ្មី',
  'Product name': 'ឈ្មោះផលិតផល',
  'Initial quantity': 'ចំនួនដំបូង',
  'IN STOCK': 'ក្នុងស្តុក',
  'Movement History': 'ប្រវត្តិចលនា',
  'Stock Entry': 'បញ្ចូលស្តុក',
  'Stock Exit': 'ដកស្តុក',
  'Quantity': 'បរិមាណ',
  'Unit': 'ឯកតា',
  'Reason / Details': 'មូលហេតុ / ព័ត៌មានលម្អិត',
  'Reports': 'របាយការណ៍',
  'Complete analysis of your data': 'ការវិភាគទិន្នន័យរបស់អ្នក',
  'Financial': 'ហិរញ្ញវត្ថុ',
  'Patients': 'អ្នកជំងឺ',
  'Appointments': 'ការណាត់ជួប',
  'Details': 'ព័ត៌មានលម្អិត',
  'View Profile': 'មើលប្រវត្តិរូប',
  'Patient Profile': 'ប្រវត្តិអ្នកជំងឺ',
  'Dentist Profile': 'ប្រវត្តិទន្តបណ្ឌិត',
  'Personnel Profile': 'ប្រវត្តិបុគ្គលិក',
  'Patient Code': 'លេខកូដអ្នកជំងឺ',
  'Registered': 'បានចុះឈ្មោះ',
  'Not provided': 'មិនបានផ្តល់',
  'Close': 'បិទ',
  'Personnel': 'បុគ្គលិក',
  'Clinic team management': 'គ្រប់គ្រងក្រុមការងារគ្លីនិក',
  '+ Add Member': '+ បន្ថែមសមាជិក',
  'New Member': 'សមាជិកថ្មី',
  'Role': 'តួនាទី',
  'Other': 'ផ្សេងៗ',
  'Image Gallery': 'វិចិត្រសាលរូបភាព',
  'X-rays and clinical photos': 'កាំរស្មីអ៊ិច និងរូបថតគ្លីនិក',
  'Search by patient, company or policy number...': 'ស្វែងរកតាមអ្នកជំងឺ ក្រុមហ៊ុន ឬលេខបណ្ណ...',
  'Clinic configuration and preferences': 'ការកំណត់រចនាសម្ព័ន្ធ និងចំណូលចិត្តគ្លីនិក',
  'Clinic Identity': 'ព័ត៌មានអត្តសញ្ញាណគ្លីនិក',
  'ADMINISTRATIVE INFORMATION': 'ព័ត៌មានរដ្ឋបាល',
  'System Preferences': 'ចំណូលចិត្តប្រព័ន្ធ',
  'LOCALIZATION AND VISUALS': 'ភាសា និងរូបរាង',
  'Application currency': 'រូបិយប័ណ្ណកម្មវិធី',
  'Exchange rate (KHR per USD)': 'អត្រាប្តូរប្រាក់ (KHR ក្នុង 1 USD)',
  'Application language': 'ភាសាកម្មវិធី',
  'Amount (KHR)': 'ចំនួនទឹកប្រាក់ (KHR)',
  'Amount (USD)': 'ចំនួនទឹកប្រាក់ (USD)',
  'Price (KHR)': 'តម្លៃ (KHR)',
  'Price (USD)': 'តម្លៃ (USD)',
  'Exchange rate must be greater than zero': 'អត្រាប្តូរប្រាក់ត្រូវតែធំជាងសូន្យ',
  'Clinic logo': 'ឡូហ្គោគ្លីនិក',
  'Navigation color': 'ពណ៌របាររុករក',
  'Customize navigation color': 'ប្ដូរពណ៌របាររុករក',
  'Print header and footer': 'ក្បាលទំព័រ និងបាតទំព័របោះពុម្ព',
  'Print header image': 'រូបភាពក្បាលទំព័របោះពុម្ព',
  'Print footer image': 'រូបភាពបាតទំព័របោះពុម្ព',
  'Footer text': 'អត្ថបទបាតទំព័រ',
  'Optional text printed at the bottom of each document.': 'អត្ថបទជាជម្រើសដែលបោះពុម្ពនៅបាតឯកសារនីមួយៗ។',
  'Show header': 'បង្ហាញក្បាលទំព័រ',
  'Show footer': 'បង្ហាញបាតទំព័រ',
  'Upload image': 'បញ្ចូលរូបភាព',
  'Remove image': 'លុបរូបភាព',
  'No image selected': 'មិនទាន់ជ្រើសរើសរូបភាព',
  'PNG, JPG, or WebP. Max 2 MB.': 'PNG, JPG ឬ WebP។ ទំហំអតិបរមា 2 MB។',
  'Changes apply to bills, invoices, and other printouts after saving.': 'ការផ្លាស់ប្តូរនឹងមានប្រសិទ្ធភាពលើវិក្កយបត្រ និងឯកសារបោះពុម្ព បន្ទាប់ពីរក្សាទុក។',
  'Choose a JPG, PNG, or WebP image.': 'សូមជ្រើសរើសរូបភាព JPG, PNG ឬ WebP។',
  'Print images must be 2 MB or smaller.': 'រូបភាពបោះពុម្ពត្រូវមានទំហំ 2 MB ឬតិចជាងនេះ។',
  'UPLOAD LOGO': 'បញ្ចូលឡូហ្គោ',
  'PNG or JPG, max 2MB': 'PNG ឬ JPG ទំហំអតិបរមា 2MB',
  'Save Settings': 'រក្សាទុកការកំណត់',
  'Settings saved': 'បានរក្សាទុកការកំណត់',
  'Clinic name is required': 'ត្រូវបញ្ចូលឈ្មោះគ្លីនិក',
  'No data': 'គ្មានទិន្នន័យ',
  'No images': 'មិនទាន់មានរូបភាពទេ',
  'No prescriptions': 'មិនទាន់មានវេជ្ជបញ្ជាទេ',
  'No insurance': 'មិនទាន់មានធានារ៉ាប់រងទេ',
  'No team members yet': 'មិនទាន់មានសមាជិកក្រុមទេ',
  'Add a patient first': 'សូមបន្ថែមអ្នកជំងឺជាមុន',
  'Select at least one treatment': 'សូមជ្រើសរើសការព្យាបាលយ៉ាងតិចមួយ',
  'Enter a valid amount': 'សូមបញ្ចូលចំនួនទឹកប្រាក់ត្រឹមត្រូវ',
  'Amount exceeds balance': 'ចំនួនទឹកប្រាក់លើសសមតុល្យ',
  'Delete this item?': 'លុបធាតុនេះមែនទេ?',
  'Delete this treatment record?': 'លុបកំណត់ត្រាការព្យាបាលនេះមែនទេ?',
  'Reset the whole queue?': 'កំណត់ជួរទាំងមូលឡើងវិញមែនទេ?',
  'Session expired': 'សម័យប្រើប្រាស់បានផុតកំណត់',
  'Invalid username or password': 'ឈ្មោះអ្នកប្រើប្រាស់ ឬពាក្យសម្ងាត់មិនត្រឹមត្រូវ',
  "Manage your patients' insurance information": 'គ្រប់គ្រងព័ត៌មានធានារ៉ាប់រងរបស់អ្នកជំងឺ',
  'Create a new prescription to get started': 'បង្កើតវេជ្ជបញ្ជាថ្មី ដើម្បីចាប់ផ្តើម',
  'Add an insurance to get started': 'បន្ថែមធានារ៉ាប់រង ដើម្បីចាប់ផ្តើម',
  'Choose a patient to see their images': 'ជ្រើសរើសអ្នកជំងឺ ដើម្បីមើលរូបភាព',
  'Start by adding an X-ray or photo.': 'ចាប់ផ្តើមដោយបន្ថែមរូបភាពកាំរស្មីអ៊ិច ឬរូបថត',
  'DENTAL CLINIC MANAGEMENT': 'ការគ្រប់គ្រងគ្លីនិកធ្មេញ',
  'Clinic name': 'ឈ្មោះគ្លីនិក',
  'Contact email': 'អ៊ីមែលទំនាក់ទំនង',
  'Physical address': 'អាសយដ្ឋានទីតាំង',
  'Website': 'គេហទំព័រ',
  'License number': 'លេខអាជ្ញាបណ្ណ',
  'Registration number': 'លេខចុះបញ្ជី',
  'Tax ID': 'លេខសម្គាល់ពន្ធ',
  'Specialties': 'ឯកទេស',
  'Business hours': 'ម៉ោងធ្វើការ',
  'Clinic name is required': 'ត្រូវបញ្ចូលឈ្មោះគ្លីនិក',
  'DEVISE:': 'រូបិយប័ណ្ណ:',
  'ADMINISTRATIVE INFORMATION': 'ព័ត៌មានរដ្ឋបាល',
  'LOCALIZATION AND VISUALS': 'ភាសា និងរូបរាង',
  'Clinic Identity': 'ព័ត៌មានអត្តសញ្ញាណគ្លីនិក',
  'TOTAL PATIENTS': 'ចំនួនអ្នកជំងឺសរុប',
  'APPOINTMENTS (TODAY)': 'ការណាត់ជួប (ថ្ងៃនេះ)',
  'NET PROFIT': 'ប្រាក់ចំណេញសុទ្ធ',
  'TOTAL REVENUE': 'ចំណូលសរុប',
  'TOTAL EXPENSES': 'ចំណាយសរុប',
  'ACTIVE PATIENTS': 'អ្នកជំងឺសកម្ម',
  'Avg Coverage': 'រ៉ាប់រងមធ្យម',
  'Avg Reimbursement': 'សំណងមធ្យម',
  'Average Coverage': 'កម្រិតរ៉ាប់រងមធ្យម',
  'Average Reimbursement': 'សំណងមធ្យម',
  'Company': 'ក្រុមហ៊ុន',
  'Policy': 'បណ្ណធានារ៉ាប់រង',
  'Coverage': 'ការរ៉ាប់រង',
  'Reimb.': 'សំណង',
  'Valid': 'សុពលភាព',
  'Draft': 'សេចក្តីព្រាង',
  'draft': 'សេចក្តីព្រាង',
  'active': 'សកម្ម',
  'No prescriptions': 'មិនទាន់មានវេជ្ជបញ្ជាទេ',
  'Create a prescription to get started': 'បង្កើតវេជ្ជបញ្ជា ដើម្បីចាប់ផ្តើម',
  "Manage your patients' insurance information": 'គ្រប់គ្រងព័ត៌មានធានារ៉ាប់រងរបស់អ្នកជំងឺ',
  "Manage your patients' prescriptions": 'គ្រប់គ្រងវេជ្ជបញ្ជារបស់អ្នកជំងឺ',
  'Monthly Revenue': 'ចំណូលប្រចាំខែ',
  'Monthly': 'ប្រចាំខែ',
  'Financial': 'ហិរញ្ញវត្ថុ',
  'Excel (XLSX)': 'Excel (XLSX)',
  'Appointments (today)': 'ការណាត់ជួប (ថ្ងៃនេះ)',
  'TOTAL:': 'សរុប:',
  'PRODUCT': 'ផលិតផល',
  'TYPE': 'ប្រភេទ',
  'QUANTITY': 'បរិមាណ',
  'REASON': 'មូលហេតុ',
  'ACTIONS': 'សកម្មភាព',
  'UNIT': 'ឯកតា',
  'IN STOCK': 'ក្នុងស្តុក',
  'TODAY': 'ថ្ងៃនេះ',
  'No images': 'មិនទាន់មានរូបភាពទេ',
  'Select a patient': 'ជ្រើសរើសអ្នកជំងឺ',
  'Choose a patient to see their images': 'ជ្រើសរើសអ្នកជំងឺ ដើម្បីមើលរូបភាព',
  'Add a patient first': 'សូមបន្ថែមអ្នកជំងឺជាមុន',
  'No team members yet': 'មិនទាន់មានសមាជិកក្រុមទេ',
  'No invoices': 'មិនទាន់មានវិក្កយបត្រទេ',
  'No payments': 'មិនទាន់មានការទូទាត់ទេ',
  'No insurance': 'មិនទាន់មានធានារ៉ាប់រងទេ',
  'No appointments': 'មិនទាន់មានការណាត់ជួបទេ',
  'No products': 'មិនទាន់មានផលិតផលទេ',
  'No expenses': 'មិនទាន់មានចំណាយទេ',
  'No data': 'គ្មានទិន្នន័យ',
  'No record found': 'រកមិនឃើញកំណត់ត្រា',
  'No records found matching the filters.': 'រកមិនឃើញកំណត់ត្រាដែលត្រូវនឹងតម្រងទេ',
  'Patient information': 'ព័ត៌មានអ្នកជំងឺ',
  'Practitioner': 'អ្នកអនុវត្ត',
  'Active Patients': 'អ្នកជំងឺសកម្ម',
  'Total': 'សរុប',
  'TOTAL': 'សរុប',
  'Status:': 'ស្ថានភាព:',
  'LOW STOCK': 'ស្តុកមានតិច',
  'PDF': 'PDF',
  'Excel (XLSX)': 'ទាញយក Excel (XLSX)',
  '+ New Appointment': '+ ការណាត់ជួបថ្មី',
  'New Appointment': 'ការណាត់ជួបថ្មី',
  'Close Month': 'បិទខែ',
  'Close Payment Period': 'បិទរយៈពេលទូទាត់',
  'Close and Download': 'បិទ និងទាញយក',
  'Month closed': 'បានបិទខែ',
  'Nothing to close': 'គ្មានអ្វីត្រូវបិទទេ',
  'Payments Summary': 'សេចក្តីសង្ខេបការទូទាត់',
  'Total to pay': 'ចំនួនសរុបត្រូវបង់',
  'items low': 'មុខទំនិញមានស្តុកទាប',
  'Item': 'ធាតុ',
  'items': 'ធាតុ',
  'Jan': 'មករា',
  'Feb': 'កុម្ភៈ',
  'Mar': 'មីនា',
  'Apr': 'មេសា',
  'May': 'ឧសភា',
  'Jun': 'មិថុនា',
  'Jul': 'កក្កដា',
  'Aug': 'សីហា',
  'Sep': 'កញ្ញា',
  'Oct': 'តុលា',
  'Nov': 'វិច្ឆិកា',
  'Dec': 'ធ្នូ',
  'January': 'មករា',
  'February': 'កុម្ភៈ',
  'March': 'មីនា',
  'April': 'មេសា',
  'June': 'មិថុនា',
  'July': 'កក្កដា',
  'August': 'សីហា',
  'September': 'កញ្ញា',
  'October': 'តុលា',
  'November': 'វិច្ឆិកា',
  'December': 'ធ្នូ',
  'Nom': 'ឈ្មោះ',
  'Téléphone': 'ទូរស័ព្ទ',
  'Inscrit': 'បានចុះឈ្មោះ',
  'Close Month': 'បិទខែ',
  'FICHE DE PAIE': 'ប័ណ្ណបើកប្រាក់ខែ',
  'WEEKLY VIEW': 'ទិដ្ឋភាពប្រចាំសប្តាហ៍',
  'Print': 'បោះពុម្ព',
  'paid': 'បានទូទាត់',
  'PAID': 'បានទូទាត់',
  'Balance': 'សមតុល្យ',
  'Create invoice': 'បង្កើតវិក្កយបត្រ',
  'Create Prescription': 'បង្កើតវេជ្ជបញ្ជា',
  'Create a prescription to get started': 'បង្កើតវេជ្ជបញ្ជា ដើម្បីចាប់ផ្តើម',
  'No unpaid invoices': 'មិនមានវិក្កយបត្រមិនទាន់បង់ទេ',
  'Add Insurance': 'បន្ថែមធានារ៉ាប់រង',
  '+ Add Insurance': '+ បន្ថែមធានារ៉ាប់រង',
  'Edit Insurance': 'កែសម្រួលធានារ៉ាប់រង',
  'Add a patient first': 'សូមបន្ថែមអ្នកជំងឺជាមុន',
  'Treatment details': 'ព័ត៌មានលម្អិតការព្យាបាល',
  'Manage clinic spending': 'គ្រប់គ្រងចំណាយគ្លីនិក',
  'Search an expense...': 'ស្វែងរកចំណាយ...',
  'Supplies and inventory management': 'គ្រប់គ្រងសម្ភារៈ និងសារពើភណ្ឌ',
  'Movement History': 'ប្រវត្តិចលនា',
  'PRODUCT': 'ផលិតផល',
  'TYPE': 'ប្រភេទ',
  'QUANTITY': 'បរិមាណ',
  'REASON': 'មូលហេតុ',
  'ACTIONS': 'សកម្មភាព',
  'Heure': 'ម៉ោង',
  'Motif': 'មូលហេតុ',
  'Statut': 'ស្ថានភាព',
  'Produit': 'ផលិតផល',
  'Unité': 'ឯកតា',
  'Quantité': 'បរិមាណ',
  'Assistant': 'ជំនួយការ',
  'Receptionist': 'អ្នកទទួលភ្ញៀវ',
  'Nurse': 'គិលានុបដ្ឋាក',
  'Accountant': 'គណនេយ្យករ',
  'Staff': 'បុគ្គលិក',
  'Close Month': 'បិទខែ',
  'Close Payment Period': 'បិទរយៈពេលទូទាត់',
  'Close the month? Commission totals will reset to 0.': 'បិទខែនេះមែនទេ? កម្រៃជើងសារនឹងកំណត់ឡើងវិញទៅ 0។',
  'Delete this movement? Stock will be reverted.': 'លុបចលនានេះមែនទេ? ស្តុកនឹងត្រឡប់ទៅសភាពមុន។',
  'Save': 'រក្សាទុក',
  'Change': 'ផ្លាស់ប្តូរ',
  'Upload image': 'បញ្ចូលរូបភាព',
  'Import image': 'នាំចូលរូបភាព',
  'Image type': 'ប្រភេទរូបភាព',
  'Clinical Photo': 'រូបថតគ្លីនិក',
  'X-Ray': 'កាំរស្មីអ៊ិច',
  'Panoramic': 'រូបភាពទិដ្ឋភាពទូលាយ',
  'Scan': 'ស្កេន',
  'Add Image': 'បន្ថែមរូបភាព',
  'Add Scan': 'បន្ថែមរូបស្កេន',
  '+ Add Scan': '+ បន្ថែមរូបស្កេន',
  'Nothing to close': 'គ្មានអ្វីត្រូវបិទទេ',
  'Close and Download': 'បិទ និងទាញយក',
  'Close Month': 'បិទខែ',
  'This action will generate payslips for all dentists and close the period.': 'សកម្មភាពនេះនឹងបង្កើតប័ណ្ណបើកប្រាក់ខែសម្រាប់ទន្តបណ្ឌិតទាំងអស់ និងបិទរយៈពេល។',
  'Treatment history': 'ប្រវត្តិការព្យាបាល',
  'Adult': 'មនុស្សពេញវ័យ',
  'Child': 'កុមារ',
  'TOTAL:': 'សរុប:',
  'PATIENTS': 'អ្នកជំងឺ',
  'items low': 'មុខទំនិញមានស្តុកទាប',
  'Mon': 'ចន្ទ',
  'Tue': 'អង្គារ',
  'Wed': 'ពុធ',
  'Thu': 'ព្រហស្បតិ៍',
  'Fri': 'សុក្រ',
  'Sat': 'សៅរ៍',
  'Sun': 'អាទិត្យ',
  'New Treatment': 'ការព្យាបាលថ្មី',
  'Edit Treatment': 'កែសម្រួលការព្យាបាល',
  'New Appointment': 'ការណាត់ជួបថ្មី',
  'New Product': 'ផលិតផលថ្មី',
  'Edit Product': 'កែសម្រួលផលិតផល',
  'New Expense': 'ចំណាយថ្មី',
  'New Member': 'សមាជិកថ្មី',
  'Edit Member': 'កែសម្រួលសមាជិក',
  'Add Insurance': 'បន្ថែមធានារ៉ាប់រង',
  'Edit Insurance': 'កែសម្រួលធានារ៉ាប់រង',
  'Add Image': 'បន្ថែមរូបភាព',
  'UPLOAD LOGO': 'បញ្ចូលឡូហ្គោ',
  'Search by patient, medication...': 'ស្វែងរកតាមអ្នកជំងឺ ឬឱសថ...',
  'Search by patient, company or policy number...': 'ស្វែងរកតាមអ្នកជំងឺ ក្រុមហ៊ុន ឬលេខបណ្ណ...',
  'Treatment catalog and pricing': 'បញ្ជីការព្យាបាល និងតម្លៃ',
  'Consultation management': 'ការគ្រប់គ្រងការពិគ្រោះ',
  'No patients yet': 'មិនទាន់មានអ្នកជំងឺទេ',
  'No appointments yet': 'មិនទាន់មានការណាត់ជួបទេ',
  'No ticket': 'មិនទាន់មានសំបុត្រទេ',
  'No tickets': 'មិនទាន់មានសំបុត្រទេ',
  'No expenses': 'មិនទាន់មានចំណាយទេ',
  'No products': 'មិនទាន់មានផលិតផលទេ',
  'Add at least one medication': 'សូមបន្ថែមឱសថយ៉ាងតិចមួយ',
  'Enter description and amount': 'សូមបញ្ចូលការពិពណ៌នា និងចំនួនទឹកប្រាក់',
  'Invalid quantity': 'បរិមាណមិនត្រឹមត្រូវ',
  'Not enough stock': 'ស្តុកមិនគ្រប់គ្រាន់',
  'File too large (max 5MB)': 'ឯកសារធំពេក (អតិបរមា 5MB)',
  'Logo too large (max 2MB)': 'ឡូហ្គោធំពេក (អតិបរមា 2MB)',
  'Patient added': 'បានបន្ថែមអ្នកជំងឺ',
  'Language updated': 'បានធ្វើបច្ចុប្បន្នភាពភាសា',
  'Currency updated': 'បានធ្វើបច្ចុប្បន្នភាពរូបិយប័ណ្ណ',
  'Treatment created': 'បានបង្កើតការព្យាបាល',
  'Appointment created': 'បានបង្កើតការណាត់ជួប',
  'Prescription created': 'បានបង្កើតវេជ្ជបញ្ជា',
  'Image added': 'បានបន្ថែមរូបភាព',
  'Expense added': 'បានបន្ថែមចំណាយ',
  'Payment recorded': 'បានកត់ត្រាការទូទាត់',
  'Invoice created': 'បានបង្កើតវិក្កយបត្រ',
  'Add a dentist first': 'សូមបន្ថែមទន្តបណ្ឌិតជាមុន',
  'No unpaid invoices': 'មិនមានវិក្កយបត្រមិនទាន់បង់ទេ',
  'Utilities': 'សេវាសាធារណៈ',
  'Supplies': 'សម្ភារៈប្រើប្រាស់',
  'Salaries': 'ប្រាក់ខែ',
  'Rent': 'ថ្លៃជួល',
  'Equipment': 'ឧបករណ៍',
  'Maintenance': 'ការថែទាំ',
  'boxes': 'ប្រអប់',
  'packs': 'កញ្ចប់',
  'bottles': 'ដប',
  'unit': 'ឯកតា'
};
const validLanguage = value => LANGUAGES.some(([code]) => code === value);
let APP_LANGUAGE = localStorage.getItem('ba_language');
if (!validLanguage(APP_LANGUAGE)) APP_LANGUAGE = 'en';
const originalText = new WeakMap(), originalAttributes = new WeakMap();
const UI_TERMS = Object.keys(UI_KM).sort((a, b) => b.length - a.length);
const UI_PATTERN = new RegExp(`(^|[^A-Za-z])(${UI_TERMS.map(term => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})(?=$|[^A-Za-z])`, 'gi');

function translatedText(source) {
  if (APP_LANGUAGE === 'en') return source;
  return source.replace(UI_PATTERN, (match, prefix, english) => {
    const khmer = UI_KM[UI_TERMS.find(term => term.toLowerCase() === english.toLowerCase())];
    return prefix + (APP_LANGUAGE === 'km' ? khmer : `${khmer} (${english})`);
  });
}

function translateTree(root) {
  if (root.nodeType === Node.TEXT_NODE) {
    if (!originalText.has(root)) originalText.set(root, root.nodeValue);
    const source = originalText.get(root);
    const parent = root.parentElement;
    if (parent && parent.tagName === 'OPTION' && !parent.hasAttribute('value')) parent.setAttribute('value', source.trim());
    root.nodeValue = translatedText(source);
  } else if (root.nodeType === Node.ELEMENT_NODE || root.nodeType === Node.DOCUMENT_NODE) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) translateTree(node);
    const elements = root.nodeType === Node.ELEMENT_NODE ? [root, ...root.querySelectorAll('*')] : [...root.querySelectorAll('*')];
    for (const element of elements) {
      for (const name of ['placeholder', 'title', 'aria-label']) {
        if (!element.hasAttribute(name)) continue;
        let sources = originalAttributes.get(element);
        if (!sources) { sources = new Map(); originalAttributes.set(element, sources); }
        if (!sources.has(name)) sources.set(name, element.getAttribute(name));
        element.setAttribute(name, translatedText(sources.get(name)));
      }
    }
  }
}

function setAppLanguage(language) {
  if (!validLanguage(language)) throw new Error('Unsupported language');
  APP_LANGUAGE = language;
  localStorage.setItem('ba_language', language);
  document.documentElement.lang = language === 'km' ? 'km' : 'en';
  translateTree(document.body);
}

function confirmInApp(message) {
  return window.confirm(translatedText(message));
}

async function saveQuickPreference(key, value) {
  try {
    const saved = await api('PUT', '/settings', { [key]: value });
    if (key === 'language') setAppLanguage(saved.language);
    applyClinic(saved);
    if (key !== 'navColor') go(page);
    toast(key === 'language' ? 'Language updated' : key === 'currency' ? 'Currency updated' : 'Navigation color updated');
  } catch (e) {
    toast(e.message);
    applyClinic(CLINIC);
  }
}

const languageObserver = new MutationObserver(records => {
  records.forEach(record => record.addedNodes.forEach(node => translateTree(node)));
});
languageObserver.observe(document.body, { childList: true, subtree: true });

function fitBrandName(b) {
  if (!b) return;
  const name = b.querySelector('.brand-name');
  const subtitle = b.querySelector('.brand small');
  if (!name || !subtitle) return;
  const desktop = window.matchMedia('(min-width: 761px)').matches;
  let fontSize = desktop ? 20 : 18;
  name.style.fontSize = fontSize + 'px';
  subtitle.style.fontSize = '10px';
  const logo = b.querySelector('.brand-logo');
  const logoWidth = logo ? logo.getBoundingClientRect().width : 48;
  const marginRight = logo ? parseFloat(getComputedStyle(logo).marginRight) || 0 : 0;
  const availableWidth = Math.max(40, b.clientWidth - logoWidth - marginRight
    - (parseFloat(getComputedStyle(b).paddingLeft) || 0)
    - (parseFloat(getComputedStyle(b).paddingRight) || 0));
  name.style.maxWidth = availableWidth + 'px';
  while (name.scrollWidth > availableWidth && fontSize > 10) {
    fontSize = Math.max(10, fontSize - 0.5);
    name.style.fontSize = fontSize + 'px';
  }
  const textWidth = (element, text) => {
    const style = getComputedStyle(element);
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    context.font = style.font;
    const letterSpacing = parseFloat(style.letterSpacing) || 0;
    return context.measureText(text).width + Math.max(0, text.length - 1) * letterSpacing;
  };
  const nameTextWidth = Math.min(availableWidth, textWidth(name, name.textContent));
  const subtitleAvailableWidth = Math.max(1, nameTextWidth);
  const subtitleBaseSize = 10;
  subtitle.style.letterSpacing = '0px';
  subtitle.style.fontSize = subtitleBaseSize + 'px';
  const subtitleTextWidth = textWidth(subtitle, subtitle.textContent);
  let subtitleSize = Math.max(1, subtitleBaseSize * subtitleAvailableWidth / subtitleTextWidth);
  subtitle.style.fontSize = subtitleSize + 'px';
  const measuredSubtitleWidth = textWidth(subtitle, subtitle.textContent);
  const spacingCount = Math.max(1, Array.from(subtitle.textContent).length - 1);
  subtitle.style.letterSpacing = (subtitleAvailableWidth - measuredSubtitleWidth) / spacingCount + 'px';
  subtitle.style.maxWidth = nameTextWidth + 'px';
}

window.addEventListener('resize', () => requestAnimationFrame(() => fitBrandName(document.querySelector('.brand'))));
document.fonts?.ready.then(() => fitBrandName(document.querySelector('.brand')));

function applyClinic(s) {
  Object.assign(CLINIC, s); CUR = s.currency || 'KHR';
  const navColor = /^#[0-9a-f]{6}$/i.test(s.navColor || '') ? s.navColor : '#0f1b3d';
  document.documentElement.style.setProperty('--navy', navColor);
  const rate = Number(s.exchangeRate);
  USD_TO_KHR = Number.isFinite(rate) && rate > 0 ? rate : 4000;
  const b = document.querySelector('.brand');
  if (b) {
    b.innerHTML = `${s.logo ? `<img class="brand-logo" src="${s.logo}" alt="">` : '<span class="brand-logo brand-placeholder" aria-hidden="true">🦷</span>'}<span class="brand-copy"><span class="brand-name">${esc(s.name || 'BA Dental')}</span><small>DENTAL MANAGEMENT SYSTEM</small></span>`;
    b.querySelector('.brand-name').title = s.name || 'BA Dental';
    requestAnimationFrame(() => fitBrandName(b));
  }
  const mn = $('#main'); let tb = $('#tb');
  if (!tb && mn) { const w = document.createElement('div'); w.style.cssText = 'flex:1;display:flex;flex-direction:column;overflow:hidden;min-width:0'; mn.before(w); tb = document.createElement('div'); tb.id = 'tb'; w.append(tb, mn); }
  if (tb) {
    tb.style.cssText = 'display:flex;justify-content:flex-end;align-items:center;gap:22px;padding:12px 36px;background:#fffc;border-bottom:1px solid #e2e8f0;font-size:11px;font-weight:700;color:var(--mut)';
    const langLabels = { en: 'EN', km: 'KM', 'km-en': 'KM + EN' };
    tb.innerHTML = `<span class="tag">🌐 <select id="quick-language" aria-label="Application language">${LANGUAGES.map(([code]) => `<option value="${code}" ${APP_LANGUAGE === code ? 'selected' : ''}>${langLabels[code]}</option>`).join('')}</select></span>
      <span>DEVISE: <span class="tag"><select id="quick-currency" aria-label="Application currency">${CURS.map(([code]) => `<option value="${code}" ${CUR === code ? 'selected' : ''}>${code}</option>`).join('')}</select></span></span>
      <span><button class="ic" id="quick-nav-color" type="button" aria-label="Customize navigation color" title="Customize navigation color">🎨</button><input id="quick-nav-color-picker" type="color" value="${navColor}" aria-label="Navigation color" hidden></span>
      <span style="font-size:16px">🔔</span><span style="text-align:right">TODAY<br><b style="color:var(--ink);font-size:13px">${new Date().toLocaleDateString(APP_LANGUAGE === 'km' ? 'km-KH' : 'en-US', { month: 'long', day: 'numeric' })}</b></span>`;
    tb.querySelector('#quick-language').onchange = e => saveQuickPreference('language', e.target.value);
    tb.querySelector('#quick-currency').onchange = e => saveQuickPreference('currency', e.target.value);
    const colorPicker = tb.querySelector('#quick-nav-color-picker');
    tb.querySelector('#quick-nav-color').onclick = () => colorPicker.click();
    colorPicker.oninput = e => document.documentElement.style.setProperty('--navy', e.target.value);
    colorPicker.onchange = e => saveQuickPreference('navColor', e.target.value);
    colorPicker.onblur = () => document.documentElement.style.setProperty('--navy', colorPicker.value);
  }
}

// ---------- Settings ----------
PAGES.settings = async () => {
  const s = await api('GET', '/settings'); let logo = s.logo || '';
  const canManageUsers = ME.permissions && (ME.permissions.includes('*') || ME.permissions.includes('settings'));
  const users = canManageUsers ? await api('GET', '/users') : [];
  const userProfiles = canManageUsers ? await api('GET', '/user-profiles') : { dentists: [], personnel: [] };
  const canManageClinics = ME.systemAdministrator === true;
  const clinics = canManageClinics ? await api('GET', '/clinics') : [];
  const printImages = { headerImage: s.headerImage || '', footerImage: s.footerImage || '' };
  const I = (k, l, ph = '', w = '') => `<label class="${w}">${l}<input data-k="${k}" value="${esc(s[k])}" placeholder="${ph}"></label>`;
  $('#main').innerHTML = `<div style="max-width:800px;margin:0 auto"><div class="top"><div><h1>Settings</h1><p>Clinic configuration and preferences</p></div></div>
  ${canManageClinics ? `<div class="card"><h3 style="margin:0">🏥 Clinic Databases</h3><small style="color:var(--mut);font-weight:700">SYSTEM ADMINISTRATOR ONLY · EACH CLINIC HAS ISOLATED DATA AND USERS</small>
  <div style="margin-top:14px"><table><tr><th>Clinic</th><th>Login URL</th><th>Status</th><th>Action</th></tr>${clinics.map(clinic => `<tr><td><b>${esc(clinic.name)}</b></td><td><a href="/${esc(clinic.slug)}" target="_blank" rel="noopener">${esc(location.host + '/' + clinic.slug)}</a></td><td>${clinic.active ? '<span class="tag">ACTIVE</span>' : ''}</td><td>${clinic.active ? '' : `<button type="button" class="g" data-select-clinic="${esc(clinic.id)}">Open clinic</button>`}</td></tr>`).join('')}</table></div>
  <div class="fg" style="margin-top:14px"><label class="w">New clinic name<input id="new-clinic-name" required></label></div><div class="bt"><button type="button" class="p" id="create-clinic">Create clinic database</button></div></div>` : ''}
  <div class="card"><h3 style="margin:0">🏥 Clinic Identity</h3><small style="color:var(--mut);font-weight:700">ADMINISTRATIVE INFORMATION</small><div class="fg" style="margin-top:14px">
  ${I('name', 'Clinic name')}${I('email', 'Contact email')}${I('phone', 'Phone')}${I('addr', 'Physical address')}${I('website', 'Website', 'https://www.example.com')}${I('license', 'License number', 'Ex: LIC-2024-001')}${I('regNumber', 'Registration number', 'Ex: REG-2024-001')}${I('taxId', 'Tax ID', 'Ex: TAX123456789')}
  ${I('specialties', 'Specialties', 'Ex: Orthodontics, Implantology, Cosmetic Dentistry', 'w')}${I('hours', 'Business hours', 'Ex: Mon-Fri: 9:00-17:00, Sat: 9:00-14:00', 'w')}</div></div>
  <div class="card"><h3 style="margin:0">🌐 System Preferences</h3><small style="color:var(--mut);font-weight:700">LOCALIZATION AND VISUALS</small><div class="fg" style="margin-top:14px">
  <label>Application language<select id="lang">${LANGUAGES.map(([code, label]) => `<option value="${code}" ${(s.language || APP_LANGUAGE) === code ? 'selected' : ''}>${label}</option>`).join('')}</select></label>
  <label>Application currency<select id="cur">${CURS.map(c => `<option value="${c[0]}" ${(s.currency || 'KHR') === c[0] ? 'selected' : ''}>${c[1]}</option>`).join('')}</select></label>
  <label>Exchange rate (KHR per USD)<input id="exchange-rate" type="number" min="0.000001" step="any" value="${esc(s.exchangeRate || 4000)}" required></label>
  <label>Clinic logo<div id="lg" style="margin-top:6px;border:2px dashed #cbd5e1;border-radius:16px;background:#f8fafc;padding:14px;display:flex;align-items:center;gap:14px;cursor:pointer;text-transform:none"></div></label></div><input type="file" id="lf" accept="image/png,image/jpeg" hidden></div>
  <div class="card"><h3 style="margin:0">🖨️ Print header and footer</h3><small style="color:var(--mut);font-weight:700">Changes apply to bills, invoices, and other printouts after saving.</small>
  <div class="fg" style="margin-top:14px">
    ${['headerImage', 'footerImage'].map(key => `<div class="w"><label>${key === 'headerImage' ? 'Print header image' : 'Print footer image'}</label><div style="margin-top:6px;border:2px dashed #cbd5e1;border-radius:16px;background:#f8fafc;padding:14px;display:flex;align-items:center;gap:14px"><img id="${key}-preview" alt="" style="display:none;max-width:180px;max-height:70px;object-fit:contain"><span id="${key}-placeholder" style="color:var(--mut)">No image selected</span><button type="button" class="g" data-upload="${key}">Upload image</button><button type="button" class="g" data-clear="${key}">Remove image</button></div><input type="file" id="${key}-file" accept="image/png,image/jpeg,image/webp" hidden><small class="field-hint">PNG, JPG, or WebP. Max 2 MB.</small></div>`).join('')}
    <label class="w">Footer text<textarea id="footer-text" rows="3">${esc(s.footerText || '')}</textarea><small class="field-hint">Optional text printed at the bottom of each document.</small></label>
  </div></div>
  ${canManageUsers ? `<div class="card"><div style="display:flex;justify-content:space-between;align-items:center"><div><h3 style="margin:0">👤 User Permissions</h3><small style="color:var(--mut);font-weight:700">ACCOUNTS AND MODULE ACCESS</small></div><button type="button" class="p" id="add-user">+ Add User</button></div>
  <div style="margin-top:14px"><table><tr><th>User</th><th>Username</th><th>Email</th><th>Linked profile</th><th>Role</th><th>Account access</th><th>Actions</th></tr>
  ${users.map(u => `<tr><td><b>${esc(u.name)}</b></td><td>${esc(u.username)}</td><td>${esc(u.email || '')}</td><td>${u.linkedProfile ? `${u.linkedProfile.type === 'dentist' ? 'Dentist' : 'Personnel'} · ${esc(u.linkedProfile.name)}` : '—'}</td><td>${esc(u.jobRole || '—')}</td><td><span class="tag">${esc(u.role)}</span></td><td><button type="button" class="ic" data-edit-user="${u.id}" aria-label="Edit user">✏️</button>${u.id === ME.id ? '' : `<button type="button" class="ic" data-delete-user="${u.id}" aria-label="Delete user">🗑️</button>`}</td></tr>`).join('')}</table></div></div>` : ''}
  <div style="text-align:right"><button class="p" id="sv" style="padding:14px 34px">💾 Save All</button></div></div>`;
  const showLogo = () => { $('#lg').innerHTML = `${logo ? `<img src="${logo}" style="width:54px;height:54px;border-radius:12px;object-fit:cover">` : '<div style="width:54px;height:54px;background:#fff;border-radius:12px;display:grid;place-items:center;font-size:22px">🖼️</div>'}<div><b style="color:var(--gd);font-size:12px;letter-spacing:.08em">UPLOAD LOGO</b><br><small style="color:var(--mut)">PNG or JPG, max 2MB</small></div>`; };
  if (canManageClinics) {
    document.querySelectorAll('[data-select-clinic]').forEach(button => button.onclick = async () => {
      try {
        await api('POST', '/clinics/select', { clinicId: button.dataset.selectClinic });
        location.reload();
      } catch (error) { toast(error.message); }
    });
    $('#create-clinic').onclick = async () => {
      const name = $('#new-clinic-name').value.trim();
      if (!name) return toast('Clinic name is required');
      try {
        const clinic = await api('POST', '/clinics', { name });
        await api('POST', '/clinics/select', { clinicId: clinic.id });
        location.reload();
      } catch (error) { toast(error.message); }
    };
  }
  showLogo();
  $('#lg').onclick = () => $('#lf').click();
  $('#lf').onchange = e => { const f = e.target.files[0]; if (!f) return; if (f.size > 2 * 1024 * 1024) return toast('Logo too large (max 2MB)'); const r = new FileReader(); r.onload = () => { logo = r.result; showLogo(); }; r.readAsDataURL(f); };
  const showPrintImage = key => {
    const image = $('#' + key + '-preview'), placeholder = $('#' + key + '-placeholder');
    if (printImages[key]) { image.src = printImages[key]; image.style.display = 'block'; }
    else { image.removeAttribute('src'); image.style.display = 'none'; }
    placeholder.style.display = printImages[key] ? 'none' : 'inline';
  };
  ['headerImage', 'footerImage'].forEach(key => {
    showPrintImage(key);
    $('[data-upload="' + key + '"]').onclick = () => $('#' + key + '-file').click();
    $('[data-clear="' + key + '"]').onclick = () => { printImages[key] = ''; $('#' + key + '-file').value = ''; showPrintImage(key); };
    $('#' + key + '-file').onchange = async e => {
      const file = e.target.files[0]; if (!file) return;
      if (!PROFILE_PHOTO_TYPES.includes(file.type)) { toast('Choose a JPG, PNG, or WebP image.'); e.target.value = ''; return; }
      if (file.size > MAX_PROFILE_PHOTO_BYTES) { toast('Print images must be 2 MB or smaller.'); e.target.value = ''; return; }
      try { printImages[key] = await fileToDataUrl(file); showPrintImage(key); }
      catch (error) { toast(error.message); }
    };
  });
  if (canManageUsers) {
    const permissionLabels = {
      dashboard: 'Dashboard', patients: 'Patients', treatments: 'Treatments', appointments: 'Appointments',
      queue: 'Queue', records: 'Dental Records', prescriptions: 'Prescriptions', insurance: 'Insurance',
      billing: 'Billing', payments: 'Payments', expenses: 'Expenses', dentists: 'Dentists', stock: 'Stock',
      reports: 'Reports', staff: 'Personnel', imaging: 'Imaging', settings: 'Settings'
    };
    const openUserModal = user => {
      const currentProfile = user && user.profileType && user.profileId ? `${user.profileType}:${user.profileId}` : '';
      const profileChoices = [
        ...userProfiles.dentists.map(profile => ({ type: 'dentist', ...profile })),
        ...userProfiles.personnel.map(profile => ({ type: 'personnel', ...profile }))
      ];
      const m = document.createElement('div'); m.className = 'ov';
      m.innerHTML = `<div class="md" style="max-width:760px"><h3>${user ? 'Edit User' : 'Add User'}</h3><div class="fg">
        <label>Name<input id="uu-name" value="${esc(user ? user.name : '')}" required></label>
        <label>Username<input id="uu-username" value="${esc(user ? user.username : '')}" required></label>
        <label>Email<input id="uu-email" type="email" value="${esc(user ? user.email || '' : '')}" placeholder="name@example.com"></label>
        <label>Password<input id="uu-password" type="password" ${user ? '' : 'required'} placeholder="${user ? 'Leave blank to keep current password' : ''}"></label>
        <label>Role<select id="uu-job-role">${['Dentist', 'Assistant', 'Receptionist', 'Nurse', 'Accountant', 'Other'].map(role => `<option value="${role}" ${(user ? user.jobRole || 'Dentist' : 'Dentist') === role ? 'selected' : ''}>${role}</option>`).join('')}</select></label>
        <label>Account access<select id="uu-role"><option value="USER" ${!user || user.role !== 'ADMINISTRATOR' ? 'selected' : ''}>USER</option><option value="ADMINISTRATOR" ${user && user.role === 'ADMINISTRATOR' ? 'selected' : ''}>ADMINISTRATOR</option></select></label>
        <label class="w">Link Dentist or Personnel profile<select id="uu-profile"><option value="">No linked profile</option>${profileChoices.map(profile => {
          const value = `${profile.type}:${profile.id}`;
          const linked = users.some(other => other.id !== (user && user.id) && other.profileType === profile.type && Number(other.profileId) === Number(profile.id));
          const label = profile.type === 'dentist' ? `Dentist · Dr. ${profile.name}` : `Personnel · ${profile.name}`;
          return `<option value="${value}" ${currentProfile === value ? 'selected' : ''} ${linked ? 'disabled' : ''}>${esc(label)}${linked ? ' (already linked)' : ''}</option>`;
        }).join('')}</select></label>
        <div class="w"><b>Module permissions</b><div id="uu-permissions" class="permission-grid" style="margin-top:8px">${Object.entries(permissionLabels).map(([key, label]) => `<label><input type="checkbox" value="${key}" ${user && (user.permissions.includes('*') || user.permissions.includes(key)) ? 'checked' : ''}>${label}</label>`).join('')}</div></div>
      </div><div class="bt"><button type="button" class="g" id="uu-cancel">Cancel</button><button type="button" class="p" id="uu-save">Save</button></div></div>`;
      document.body.appendChild(m);
      const role = $('#uu-role'), permissions = m.querySelectorAll('#uu-permissions input');
      const syncPermissions = () => {
        const admin = role.value === 'ADMINISTRATOR';
        permissions.forEach(input => { input.disabled = admin; if (admin) input.checked = true; });
      };
      role.onchange = syncPermissions; syncPermissions();
      $('#uu-cancel').onclick = () => m.remove();
      $('#uu-save').onclick = async () => {
        const name = $('#uu-name').value.trim(), username = $('#uu-username').value.trim(), password = $('#uu-password').value;
        const email = $('#uu-email');
        if (!email.checkValidity()) { email.reportValidity(); return; }
        if (!name || !username || (!user && !password)) { toast('Name, username, and password are required'); return; }
        const [profileType = '', profileId = ''] = $('#uu-profile').value.split(':');
        const body = { name, username, email: email.value.trim(), password, jobRole: $('#uu-job-role').value, role: role.value, profileType, profileId, permissions: Array.from(permissions).filter(input => input.checked).map(input => input.value) };
        try {
          if (user) await api('PUT', '/users/' + user.id, body);
          else await api('POST', '/users', body);
          m.remove(); toast(user ? 'User updated' : 'User added'); PAGES.settings();
        } catch (error) { toast(error.message); }
      };
    };
    $('#add-user').onclick = () => openUserModal(null);
    document.querySelectorAll('[data-edit-user]').forEach(button => button.onclick = () => openUserModal(users.find(u => u.id == button.dataset.editUser)));
    document.querySelectorAll('[data-delete-user]').forEach(button => button.onclick = async () => {
      if (!confirmInApp('Delete this user?')) return;
      try { await api('DELETE', '/users/' + button.dataset.deleteUser); toast('User deleted'); PAGES.settings(); }
      catch (error) { toast(error.message); }
    });
  }
  $('#sv').onclick = async () => {
    const rateInput = $('#exchange-rate');
    if (!rateInput.checkValidity()) { rateInput.reportValidity(); return; }
    const o = { logo, ...printImages, footerText: $('#footer-text').value, currency: $('#cur').value, language: $('#lang').value, exchangeRate: Number(rateInput.value) }; document.querySelectorAll('[data-k]').forEach(i => { o[i.dataset.k] = i.value; });
    if (!o.name.trim()) return toast('Clinic name is required');
    const saved = await api('PUT', '/settings', o);
    setAppLanguage(saved.language);
    applyClinic(saved);
    translateTree(document.body);
    toast('Settings saved');
  };
};

// ---------- Appointments: List / Calendar (weekly view) ----------
const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const mondayOf = d => { const x = new Date(d); x.setHours(12, 0, 0, 0); x.setDate(x.getDate() - (x.getDay() + 6) % 7); return x; };
let apView = 'list', apMon = null;
const baseAp = PAGES.appointments;
PAGES.appointments = async () => {
  await baseAp();
  const top = document.querySelector('#main .top > div:last-child'), btn = top && top.querySelector('#na'); if (!btn) return;
  const tg = document.createElement('span'); tg.style.cssText = 'display:inline-flex;background:#f1f5f9;border-radius:12px;padding:4px;margin-right:12px';
  tg.innerHTML = ['list', 'calendar'].map(v => `<button data-v="${v}" style="padding:8px 16px;font-size:12px;letter-spacing:.08em;background:${apView === v ? '#fff' : 'transparent'};color:${apView === v ? 'var(--gd)' : 'var(--mut)'}">${v.toUpperCase()}</button>`).join('');
  top.insertBefore(tg, btn);
  tg.querySelectorAll('button').forEach(b => b.onclick = () => { apView = b.dataset.v; PAGES.appointments(); });
  if (apView !== 'calendar') return;
  apMon = apMon || mondayOf(new Date());
  const apps = await api('GET', '/appointments'), today = iso(new Date());
  const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(apMon); d.setDate(d.getDate() + i); return d; });
  const title = apMon.toLocaleDateString(APP_LANGUAGE === 'km' ? 'km-KH' : 'en-US', { month: 'long', year: 'numeric' }), DN = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
  const cal = `<div class="card"><div style="display:flex;justify-content:space-between;align-items:center"><div style="display:flex;gap:14px;align-items:center"><span style="font-size:28px">📅</span><div><b style="font-size:18px">${title[0].toUpperCase() + title.slice(1)}</b><br><small style="color:var(--mut);font-weight:700">WEEKLY VIEW</small></div></div>
    <div><button class="ic" id="pw">‹</button><button class="ic" id="tw" style="color:var(--gd);font-size:12px;font-weight:700;letter-spacing:.08em">TODAY</button><button class="ic" id="nw">›</button></div></div>
    <div style="display:grid;grid-template-columns:repeat(7,1fr);margin-top:16px;border-top:1px solid #f1f5f9">${days.map((d, i) => {
      const ds = iso(d), list = apps.filter(a => a.date === ds).sort((a, b) => a.time > b.time ? 1 : -1);
      return `<div style="padding:12px 8px;min-height:340px;border-right:1px solid #f8fafc"><div style="text-align:center;font-size:11px;font-weight:700;color:var(--mut);letter-spacing:.1em">${DN[i]}</div>
      <div style="margin:10px 0"><span style="display:inline-block;min-width:28px;text-align:center;padding:4px 6px;border-radius:14px;font-weight:700;font-size:13px;${ds === today ? 'background:var(--g);color:#fff' : 'color:var(--mut)'}">${d.getDate()}</span></div>
      ${list.map(a => `<div style="background:${a.status === 'cancelled' ? '#ffe4e6' : a.status === 'completed' ? '#dbeafe' : '#d1fae5'};border-radius:10px;padding:6px 8px;font-size:12px;margin-bottom:6px"><b>${esc(a.time)}</b> ${esc(a.patientName)}<br><small>${esc(a.reason)}</small></div>`).join('')}</div>`;
    }).join('')}</div></div>`;
  document.querySelector('#main .card').outerHTML = cal;
  const shift = n => { apMon = new Date(apMon); apMon.setDate(apMon.getDate() + n); PAGES.appointments(); };
  $('#pw').onclick = () => shift(-7); $('#nw').onclick = () => shift(7); $('#tw').onclick = () => { apMon = mondayOf(new Date()); PAGES.appointments(); };
};

// ---------- Boot ----------
const baseShow3 = showApp;
showApp = async () => {
  await baseShow3();
  try {
    const s = await api('GET', '/settings'), old = CUR, oldRate = USD_TO_KHR, oldLanguage = APP_LANGUAGE;
    setAppLanguage(validLanguage(s.language) ? s.language : 'en');
    applyClinic(s);
    if (CUR !== old || USD_TO_KHR !== oldRate || APP_LANGUAGE !== oldLanguage) go(page);
  } catch { }
};
T ? showApp() : showLogin();
