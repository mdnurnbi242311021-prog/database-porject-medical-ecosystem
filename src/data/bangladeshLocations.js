/**
 * Comprehensive Bangladesh Administrative Locations Dataset
 * 8 Divisions, 64 Districts with English and Bengali Names & Search Utilities
 * Upazila / Thana mappings for dependent dropdowns
 */

export const BANGLADESH_DIVISIONS = [
  { id: 'dhaka', nameEn: 'Dhaka', nameBn: 'ঢাকা' },
  { id: 'chattogram', nameEn: 'Chattogram', nameBn: 'চট্টগ্রাম' },
  { id: 'rajshahi', nameEn: 'Rajshahi', nameBn: 'রাজশাহী' },
  { id: 'khulna', nameEn: 'Khulna', nameBn: 'খুলনা' },
  { id: 'barishal', nameEn: 'Barishal', nameBn: 'বরিশাল' },
  { id: 'sylhet', nameEn: 'Sylhet', nameBn: 'সিলেট' },
  { id: 'rangpur', nameEn: 'Rangpur', nameBn: 'রংপুর' },
  { id: 'mymensingh', nameEn: 'Mymensingh', nameBn: 'ময়মনসিংহ' }
];

export const BANGLADESH_LOCATIONS = {
  dhaka: {
    divisionEn: 'Dhaka',
    divisionBn: 'ঢাকা',
    districts: [
      { id: 'dhaka', nameEn: 'Dhaka', nameBn: 'ঢাকা' },
      { id: 'faridpur', nameEn: 'Faridpur', nameBn: 'ফরিদপুর' },
      { id: 'gazipur', nameEn: 'Gazipur', nameBn: 'গাজীপুর' },
      { id: 'gopalganj', nameEn: 'Gopalganj', nameBn: 'গোপালগঞ্জ' },
      { id: 'kishoreganj', nameEn: 'Kishoreganj', nameBn: 'কিশোরগঞ্জ' },
      { id: 'madaripur', nameEn: 'Madaripur', nameBn: 'মাদারীপুর' },
      { id: 'manikganj', nameEn: 'Manikganj', nameBn: 'মানিকগঞ্জ' },
      { id: 'munshiganj', nameEn: 'Munshiganj', nameBn: 'মুন্সীগঞ্জ' },
      { id: 'narayanganj', nameEn: 'Narayanganj', nameBn: 'নারায়ণগঞ্জ' },
      { id: 'narsingdi', nameEn: 'Narsingdi', nameBn: 'নরসিংদী' },
      { id: 'rajbari', nameEn: 'Rajbari', nameBn: 'রাজবাড়ী' },
      { id: 'shariatpur', nameEn: 'Shariatpur', nameBn: 'শরীয়তপুর' },
      { id: 'tangail', nameEn: 'Tangail', nameBn: 'টাঙ্গাইল' }
    ]
  },
  chattogram: {
    divisionEn: 'Chattogram',
    divisionBn: 'চট্টগ্রাম',
    districts: [
      { id: 'bandarban', nameEn: 'Bandarban', nameBn: 'বান্দরবান' },
      { id: 'brahmanbaria', nameEn: 'Brahmanbaria', nameBn: 'ব্রাহ্মণবাড়িয়া' },
      { id: 'chandpur', nameEn: 'Chandpur', nameBn: 'চাঁদপুর' },
      { id: 'chattogram', nameEn: 'Chattogram', nameBn: 'চট্টগ্রাম' },
      { id: 'cumilla', nameEn: 'Cumilla', nameBn: 'কুমিল্লা' },
      { id: 'coxs_bazar', nameEn: "Cox's Bazar", nameBn: 'কক্সবাজার' },
      { id: 'feni', nameEn: 'Feni', nameBn: 'ফেনী' },
      { id: 'khagrachhari', nameEn: 'Khagrachhari', nameBn: 'খাগড়াছড়ি' },
      { id: 'lakshmipur', nameEn: 'Lakshmipur', nameBn: 'লক্ষ্মীপুর' },
      { id: 'noakhali', nameEn: 'Noakhali', nameBn: 'নোয়াখালী' },
      { id: 'rangamati', nameEn: 'Rangamati', nameBn: 'রাঙ্গামাটি' }
    ]
  },
  rajshahi: {
    divisionEn: 'Rajshahi',
    divisionBn: 'রাজশাহী',
    districts: [
      { id: 'bogura', nameEn: 'Bogura', nameBn: 'বগুড়া' },
      { id: 'joypurhat', nameEn: 'Joypurhat', nameBn: 'জয়পুরহাট' },
      { id: 'naogaon', nameEn: 'Naogaon', nameBn: 'নওগাঁ' },
      { id: 'natore', nameEn: 'Natore', nameBn: 'নাটোর' },
      { id: 'chapainawabganj', nameEn: 'Chapainawabganj', nameBn: 'চাঁপাইনবাবগঞ্জ' },
      { id: 'pabna', nameEn: 'Pabna', nameBn: 'পাবনা' },
      { id: 'rajshahi', nameEn: 'Rajshahi', nameBn: 'রাজশাহী' },
      { id: 'sirajganj', nameEn: 'Sirajganj', nameBn: 'সিরাজগঞ্জ' }
    ]
  },
  khulna: {
    divisionEn: 'Khulna',
    divisionBn: 'খুলনা',
    districts: [
      { id: 'bagerhat', nameEn: 'Bagerhat', nameBn: 'বাগেরহাট' },
      { id: 'chuadanga', nameEn: 'Chuadanga', nameBn: 'চুয়াডাঙ্গা' },
      { id: 'jashore', nameEn: 'Jashore', nameBn: 'যশোর' },
      { id: 'jhenaidah', nameEn: 'Jhenaidah', nameBn: 'ঝিনাইদহ' },
      { id: 'khulna', nameEn: 'Khulna', nameBn: 'খুলনা' },
      { id: 'kushtia', nameEn: 'Kushtia', nameBn: 'কুষ্টিয়া' },
      { id: 'magura', nameEn: 'Magura', nameBn: 'মাগুরা' },
      { id: 'meherpur', nameEn: 'Meherpur', nameBn: 'মেহেরপুর' },
      { id: 'narail', nameEn: 'Narail', nameBn: 'নড়াইল' },
      { id: 'satkhira', nameEn: 'Satkhira', nameBn: 'সাতক্ষীরা' }
    ]
  },
  barishal: {
    divisionEn: 'Barishal',
    divisionBn: 'বরিশাল',
    districts: [
      { id: 'barguna', nameEn: 'Barguna', nameBn: 'বরগুনা' },
      { id: 'barishal', nameEn: 'Barishal', nameBn: 'বরিশাল' },
      { id: 'bhola', nameEn: 'Bhola', nameBn: 'ভোলা' },
      { id: 'jhalokathi', nameEn: 'Jhalokathi', nameBn: 'ঝালকাঠি' },
      { id: 'patuakhali', nameEn: 'Patuakhali', nameBn: 'পটুয়াখালী' },
      { id: 'pirojpur', nameEn: 'Pirojpur', nameBn: 'পিরোজপুর' }
    ]
  },
  sylhet: {
    divisionEn: 'Sylhet',
    divisionBn: 'সিলেট',
    districts: [
      { id: 'habiganj', nameEn: 'Habiganj', nameBn: 'হবিগঞ্জ' },
      { id: 'moulvibazar', nameEn: 'Moulvibazar', nameBn: 'মৌলভীবাজার' },
      { id: 'sunamganj', nameEn: 'Sunamganj', nameBn: 'সুনামগঞ্জ' },
      { id: 'sylhet', nameEn: 'Sylhet', nameBn: 'সিলেট' }
    ]
  },
  rangpur: {
    divisionEn: 'Rangpur',
    divisionBn: 'রংপুর',
    districts: [
      { id: 'dinajpur', nameEn: 'Dinajpur', nameBn: 'দিনাজপুর' },
      { id: 'gaibandha', nameEn: 'Gaibandha', nameBn: 'গাইবান্ধা' },
      { id: 'kurigram', nameEn: 'Kurigram', nameBn: 'কুড়িগ্রাম' },
      { id: 'lalmonirhat', nameEn: 'Lalmonirhat', nameBn: 'লালমনিরহাট' },
      { id: 'nilphamari', nameEn: 'Nilphamari', nameBn: 'নীলফামারী' },
      { id: 'panchagarh', nameEn: 'Panchagarh', nameBn: 'পঞ্চগড়' },
      { id: 'rangpur', nameEn: 'Rangpur', nameBn: 'রংপুর' },
      { id: 'thakurgaon', nameEn: 'Thakurgaon', nameBn: 'ঠাকুরগাঁও' }
    ]
  },
  mymensingh: {
    divisionEn: 'Mymensingh',
    divisionBn: 'ময়মনসিংহ',
    districts: [
      { id: 'jamalpur', nameEn: 'Jamalpur', nameBn: 'জামালপুর' },
      { id: 'mymensingh', nameEn: 'Mymensingh', nameBn: 'ময়মনসিংহ' },
      { id: 'netrokona', nameEn: 'Netrokona', nameBn: 'নেত্রকোণা' },
      { id: 'sherpur', nameEn: 'Sherpur', nameBn: 'শেরপুর' }
    ]
  }
};

/**
 * Standard Upazila / Thana map for districts
 */
export const UPAZILA_DATA = {
  dhaka: ['ধানমন্ডি (Dhanmondi)', 'মিরপুর (Mirpur)', 'গুলশান (Gulshan)', 'উত্তরা (Uttara)', 'মোহাম্মদপুর (Mohammadpur)', 'শাহবাগ (Shahbagh)', 'মতিঝিল (Motijheel)', 'বনানী (Banani)', 'সাভার (Savar)', 'কেরানীগঞ্জ (Keraniganj)', 'ধামরাই (Dhamrai)', 'নবাবগঞ্জ (Nawabganj)', 'দোহার (Dohar)'],
  gazipur: ['গাজীপুর সদর (Sadar)', 'টঙ্গী (Tongi)', 'কালিয়াকৈর (Kaliakair)', 'শ্রীপুর (Sreepur)', 'কালীগঞ্জ (Kaliganj)', 'কাপাসিয়া (Kapasia)'],
  narayanganj: ['নারায়ণগঞ্জ সদর (Sadar)', 'সিদ্ধিরগঞ্জ (Siddhirganj)', 'ফতুল্লা (Fatullah)', 'বন্দর (Bandar)', 'রূপগঞ্জ (Rupganj)', 'সোনারগাঁও (Sonargaon)', 'আড়াইহাজার (Araihazar)'],
  faridpur: ['ফরিদপুর সদর (Sadar)', 'বোয়ালমারী (Boalmari)', 'ভাঙ্গা (Bhanga)', 'নগরকান্দা (Nagarkanda)', 'মধুখালী (Madhukhali)', 'আলফাডাঙ্গা (Alfadanga)'],
  gopalganj: ['গোপালগঞ্জ সদর (Sadar)', 'টুঙ্গিপাড়া (Tungipara)', 'কোটালীপাড়া (Kotalipara)', 'কাশিয়ানী (Kashiani)', 'মুকসুদপুর (Muksudpur)'],
  tangail: ['টাঙ্গাইল সদর (Sadar)', 'মির্জাপুর (Mirzapur)', 'কালিহাতী (Kalihati)', 'ঘাটাইল (Ghatail)', 'মধুপুর (Madhupur)', 'সখিপুর (Sakhipur)', 'গোপালপুর (Gopalpur)', 'দেলদুয়ার (Delduar)'],
  kishoreganj: ['কিশোরগঞ্জ সদর (Sadar)', 'ভৈরব (Bhairab)', 'বাজিতপুর (Bajitpur)', 'করিমগঞ্জ (Karimganj)', 'কটিয়াদী (Katiadi)', 'পাকুন্দিয়া (Pakundia)'],
  manikganj: ['মানিকগঞ্জ সদর (Sadar)', 'সিংগাইর (Singair)', 'সাটুরিয়া (Saturia)', 'শিবালয় (Shibalaya)', 'ঘিওর (Ghior)', 'দৌলতপুর (Daulatpur)'],
  munshiganj: ['মুন্সীগঞ্জ সদর (Sadar)', 'শ্রীনগর (Sreenagar)', 'সিরাজদিখান (Sirajdikhan)', 'লৌহজং (Lohajang)', 'গজারিয়া (Gazaria)', 'টঙ্গীবাড়ী (Tongibari)'],
  narsingdi: ['নরসিংদী সদর (Sadar)', 'পলাশ (Palash)', 'রায়পুরা (Raipura)', 'শিবপুর (Shibpur)', 'বেলাবো (Belabo)', 'মনোহরদী (Monohardi)'],
  rajbari: ['রাজবাড়ী সদর (Sadar)', 'পাংশা (Pangsha)', 'বালিয়াকান্দি (Baliakandi)', 'গোয়ালন্দ (Goalanda)', 'কালুখালী (Kalukhali)'],
  shariatpur: ['শরীয়তপুর সদর (Sadar)', 'জাজিরা (Zajira)', 'নড়িয়া (Naria)', 'ডামুড্যা (Damudya)', 'গোসাইরহাট (Gosairhat)', 'ভেদরগঞ্জ (Bhedarganj)'],
  madaripur: ['মাদারীপুর সদর (Sadar)', 'শিবচর (Sibchar)', 'কালকিনি (Kalkini)', 'রাজৈর (Rajoir)', 'ডাসার (Dasar)'],
  
  // Chattogram
  chattogram: ['পাঁচলাইশ (Panchlaish)', 'কোতোয়ালি (Kotwali)', 'আগ্রাবাদ (Agrabad)', 'হালিশহর (Halishahar)', 'খুলশী (Khulshi)', 'হাটহাজারী (Hathazari)', 'সীতাকুণ্ড (Sitakunda)', 'পটিয়া (Patiya)', 'রাউজান (Raozan)', 'ফটিকছড়ি (Fatikchhari)', 'আনোয়ারা (Anwara)', 'সন্দ্বীপ (Sandwip)'],
  coxs_bazar: ['কক্সবাজার সদর (Sadar)', 'টেকনাফ (Teknaf)', 'উখিয়া (Ukhiya)', 'রামু (Ramu)', 'চকোরিয়া (Chakaria)', 'মহেশখালী (Maheshkhali)', 'পেকুয়া (Pekua)', 'কুতুবদিয়া (Kutubdia)'],
  cumilla: ['কুমিল্লা আদর্শ সদর (Adarsha Sadar)', 'কুমিল্লা সদর দক্ষিণ (Sadar Dakshin)', 'চৌদ্দগ্রাম (Chauddagram)', 'লাকসাম (Laksam)', 'দাউদকান্দি (Daudkandi)', 'দেবীদ্বার (Debidwar)', 'হোমনা (Homna)', 'বরুড়া (Barura)', 'বুড়িচং (Burichang)'],
  brahmanbaria: ['ব্রাহ্মণবাড়িয়া সদর (Sadar)', 'আশুগঞ্জ (Ashuganj)', 'সরাইল (Sarail)', 'কসবা (Kasba)', 'নবীনগর (Nabinagar)', 'বাঞ্ছারামপুর (Bancharampur)', 'নাসিরনগর (Nasirnagar)'],
  chandpur: ['চাঁদপুর সদর (Sadar)', 'হাজীগঞ্জ (Hajiganj)', 'শাহরাস্তি (Shahrasti)', 'মতলব উত্তর (Matlab North)', 'মতলব দক্ষিণ (Matlab South)', 'ফরিদগঞ্জ (Faridganj)'],
  feni: ['ফেনী সদর (Sadar)', 'দাগনভূঞা (Daganbhuiyan)', 'ছাগলনাইয়া (Chhagalnaiya)', 'সোনাগাজী (Sonagazi)', 'পরশুরাম (Parshuram)', 'ফুলগাজী (Fulgazi)'],
  noakhali: ['নোয়াখালী সদর (Sadar)', 'বেগমগঞ্জ (Begumganj)', 'চাটখিল (Chatkhil)', 'কোম্পানীগঞ্জ (Companiganj)', 'হাতিয়া (Hatiya)', 'সেনবাগ (Senbagh)', 'সোনাইমুড়ী (Sonaimuri)'],
  lakshmipur: ['লক্ষ্মীপুর সদর (Sadar)', 'রায়পুর (Raipur)', 'রামগঞ্জ (Ramganj)', 'রামগতি (Ramgati)', 'কমলনগর (Kamalnagar)'],
  bandarban: ['বান্দরবান সদর (Sadar)', 'রুমা (Ruma)', 'থানচি (Thanchi)', 'রোয়াংছড়ি (Rowangchhari)', 'লামা (Lama)', 'আলীকদম (Alikadam)', 'নাইক্ষ্যংছড়ি (Naikhongchhari)'],
  khagrachhari: ['খাগড়াছড়ি সদর (Sadar)', 'দীঘিনালা (Dighinala)', 'পানছড়ি (Panchhari)', 'মহালছড়ি (Mahalchhari)', 'মাটিরাঙ্গা (Matiranga)', 'মানিকছড়ি (Manikchhari)', 'রামগড় (Ramgarh)'],
  rangamati: ['রাঙ্গামাটি সদর (Sadar)', 'কাপ্তাই (Kaptai)', 'বাঘাইছড়ি (Baghaichhari)', 'বরকল (Barkal)', 'লংগদু (Langadu)', 'নানিয়ারচর (Naniarchar)', 'জুরাইছড়ি (Juraichhari)'],

  // Rajshahi
  rajshahi: ['বোয়ালিয়া (Boalia)', 'রাজপাড়া (Rajpara)', 'মতিহার (Motihar)', 'চন্দ্রিমা (Chandrima)', 'পবা (Paba)', 'গোদাগাড়ী (Godagari)', 'তানোর (Tanore)', 'বাঘা (Bagha)', 'চারঘাট (Charghat)', 'পুঠিয়া (Puthia)', 'দুর্গাপুর (Durgapur)', 'মোহনপুর (Mohanpur)', 'বাগমারা (Bagmara)'],
  bogura: ['বগুড়া সদর (Sadar)', 'শেরপুর (Sherpur)', 'শিবগঞ্জ (Shibganj)', 'দুপচাঁচিয়া (Dupchanchia)', 'গাবতলী (Gabtali)', 'কাহালু (Kahalu)', 'নন্দীগ্রাম (Nandigram)', 'সারিয়াকান্দি (Sariakandi)', 'ধুনট (Dhunat)', 'সোনাতলা (Sonatala)', 'আদমদীঘি (Adamdighi)'],
  pabna: ['পাবনা সদর (Sadar)', 'ঈশ্বরদী (Ishwardi)', 'সাঁথিয়া (Santhia)', 'সুজানগর (Sujanagar)', 'বেড়া (Bera)', 'চাটমোহর (Chatmohar)', 'ফরিদপুর (Faridpur)', 'ভাঙ্গুড়া (Bhangura)', 'আটঘরিয়া (Atgharia)'],
  sirajganj: ['সিরাজগঞ্জ সদর (Sadar)', 'শাহজাদপুর (Shahjadpur)', 'উল্লাপাড়া (Ullapara)', 'বেলকুচি (Belkuchi)', 'রায়গঞ্জ (Raiganj)', 'কাজীপুর (Kazipur)', 'তাড়াশ (Tarash)', 'কামারখন্দ (Kamarkhanda)', 'চৌহালী (Chauhali)'],
  naogaon: ['নওগাঁ সদর (Sadar)', 'পত্নীতলা (Patnitala)', 'মহাদেবপুর (Mohadevpur)', 'ধামইরহাট (Dhamoirhat)', 'মান্দা (Manda)', 'বদলগাছী (Badalgachhi)', 'আত্রাই (Atrai)', 'রাণীনগর (Raninagar)', 'নিয়ামতপুর (Niamatpur)', 'পোরশা (Porsha)', 'সাপাহার (Sapahar)'],
  natore: ['নাটোর সদর (Sadar)', 'সিংড়া (Singra)', 'বড়াইগ্রাম (Baraigram)', 'গুরুদাসপুর (Gurudaspur)', 'লালপুর (Lalpur)', 'বাগাতিপাড়া (Bagatipara)', 'নলডাঙ্গা (Naldanga)'],
  chapainawabganj: ['চাঁপাইনবাবগঞ্জ সদর (Sadar)', 'শিবগঞ্জ (Shibganj)', 'গোমস্তাপুর (Gomastapur)', 'নাচোল (Nachole)', 'ভোলাহাট (Bholahat)'],
  joypurhat: ['জয়পুরহাট সদর (Sadar)', 'পাঁচবিবি (Panchbibi)', 'কালাই (Kalai)', 'ক্ষেতলাল (Khetlal)', 'আক্কেলপুর (Akkelpur)'],

  // Khulna
  khulna: ['খুলনা সদর (Sadar)', 'সোনাডাঙ্গা (Sonadanga)', 'খালিশপুর (Khalishpur)', 'দৌলতপুর (Daulatpur)', 'খান জাহান আলী (Khan Jahan Ali)', 'ডুমুরিয়া (Dumuria)', 'রূপসা (Rupsha)', 'তেরখাদা (Terokhada)', 'ফুলতলা (Phultala)', 'বটিয়াঘাটা (Batiaghata)', 'দাকোপ (Dacope)', 'কয়রা (Koyra)', 'পাইকগাছা (Paikgachha)'],
  jashore: ['যশোর সদর (Sadar)', 'ঝিকরগাছা (Jhikargachha)', 'অভয়নগর (Abhaynagar)', 'মণিরামপুর (Manirampur)', 'কেশবপুর (Keshabpur)', 'বাঘারপাড়া (Bagherpara)', 'শার্শা (Sharsha)', 'চৌগাছা (Chaugachha)'],
  kushtia: ['কুষ্টিয়া সদর (Sadar)', 'কুমারখালী (Kumarkhali)', 'ভেড়ামারা (Bheramara)', 'মিরপুর (Mirpur)', 'খোকসা (Khoksa)', 'দৌলতপুর (Daulatpur)'],
  jhenaidah: ['ঝিনাইদহ সদর (Sadar)', 'কালীগঞ্জ (Kaliganj)', 'শৈলকুপা (Shailkupa)', 'কোটচাঁদপুর (Kotchandpur)', 'মহেশপুর (Maheshpur)', 'হরিণাকুণ্ডু (Harinakunda)'],
  satkhira: ['সাতক্ষীরা সদর (Sadar)', 'শ্যামনগর (Shyamnagar)', 'কালীগঞ্জ (Kaliganj)', 'আশাশুনি (Assasuni)', 'তালা (Tala)', 'কলারোয়া (Kalaroa)', 'দেবহাটা (Debhata)'],
  bagerhat: ['বাগেরহাট সদর (Sadar)', 'মোংলা (Mongla)', 'ফকিরহাট (Fakirhat)', 'মোল্লাহাট (Mollahat)', 'রামপাল (Rampal)', 'কচুয়া (Kachua)', 'শরণখোলা (Sarankhola)', 'মোরেলগঞ্জ (Morrelganj)', 'চিতলমারী (Chitalmari)'],
  chuadanga: ['চুয়াডাঙ্গা সদর (Sadar)', 'আলমডাঙ্গা (Alamdanga)', 'দামুড়হুদা (Damurhuda)', 'জীবননগর (Jibannagar)'],
  meherpur: ['মেহেরপুর সদর (Sadar)', 'গাংনী (Gangni)', 'মুজিবনগর (Mujibnagar)'],
  magura: ['মাগুরা সদর (Sadar)', 'শ্রীপুর (Sreepur)', 'শালিখা (Shalikha)', 'মহম্মদপুর (Mohammadpur)'],
  narail: ['নড়াইল সদর (Sadar)', 'লোহাগড়া (Lohagara)', 'কালিয়া (Kalia)'],

  // Barishal
  barishal: ['কোতোয়ালি (Kotwali)', 'বরিশাল সদর (Sadar)', 'বাবুগঞ্জ (Babuganj)', 'বাকেরগঞ্জ (Bakerganj)', 'উজিরপুর (Wazirpur)', 'গৌরনদী (Gournadi)', 'বানারীপাড়া (Banaripara)', 'মেহেন্দীগঞ্জ (Mehendiganj)', 'মুলাদী (Muladi)', 'হিজলা (Hizla)', 'আগৈলঝাড়া (Agailjhara)'],
  patuakhali: ['পটুয়াখালী সদর (Sadar)', 'গলাচিপা (Galachipa)', 'বাউফল (Bauphal)', 'কলাপাড়া (Kalapara)', 'মির্জাগঞ্জ (Mirzaganj)', 'দুমকি (Dumki)', 'দশমিনা (Dashmina)', 'রাঙ্গাবালী (Rangabali)'],
  bhola: ['ভোলা সদর (Sadar)', 'দৌলতখান (Daulatkhan)', 'বোরহানউদ্দিন (Borhanuddin)', 'তজুমদ্দিন (Tazumuddin)', 'লালমোহন (Lalmohan)', 'চরফ্যাশন (Char Fasson)', 'মনপুরা (Monpura)'],
  pirojpur: ['পিরোজপুর সদর (Sadar)', 'ভান্ডারিয়া (Bhandaria)', 'মঠবাড়িয়া (Mathbaria)', 'নাজিরপুর (Nazirpur)', 'নেছারাবাদ (Nesarabad)', 'কাউখালী (Kawkhali)', 'ইন্দুরকানী (Indurkani)'],
  barguna: ['বরগুনা সদর (Sadar)', 'আমতলী (Amtali)', 'পাথরঘাটা (Patharghata)', 'বেতাগী (Betagi)', 'বামনা (Bamna)', 'তালতলী (Taltali)'],
  jhalokathi: ['ঝালকাঠি সদর (Sadar)', 'নলছিটি (Nalchhiti)', 'রাজাপুর (Rajapur)', 'কাঠালিয়া (Kathalia)'],

  // Sylhet
  sylhet: ['কোতোয়ালি (Kotwali)', 'আম্বরখানা (Amberkhana)', 'সিলেট সদর (Sadar)', 'দক্ষিণ সুরমা (South Surma)', 'গোলাপগঞ্জ (Golapganj)', 'বিয়ানীবাজার (Beanibazar)', 'জৈন্তাপুর (Jaintiapur)', 'কানাইঘাট (Kanaighat)', 'জকিগঞ্জ (Zakiganj)', 'বিশ্বনাথ (Biswanath)', 'ওসমানীনগর (Osmani Nagar)', 'বালাগঞ্জ (Balaganj)', 'ফেঞ্চুগঞ্জ (Fenchuganj)', 'কোম্পানীগঞ্জ (Companiganj)', 'গোয়াইনঘাট (Gowainghat)'],
  moulvibazar: ['মৌলভীবাজার সদর (Sadar)', 'শ্রীমঙ্গল (Sreemangal)', 'কমলগঞ্জ (Kamalganj)', 'কুলাউড়া (Kulaura)', 'বড়লেখা (Barlekha)', 'রাজনগর (Rajnagar)', 'জুড়ী (Juri)'],
  habiganj: ['হবিগঞ্জ সদর (Sadar)', 'মাধবপুর (Madhabpur)', 'চুনারুঘাট (Chunarughat)', 'বাহুবল (Bahubal)', 'নবীগঞ্জ (Nabiganj)', 'বানিয়াচং (Baniachong)', 'লাখাই (Lakhai)', 'আজমিরীগঞ্জ (Ajmiriganj)', 'শায়েস্তাগঞ্জ (Shayestaganj)'],
  sunamganj: ['সুনামগঞ্জ সদর (Sadar)', 'ছাতক (Chhatak)', 'জগন্নাথপুর (Jagannathpur)', 'তাহিরপুর (Tahirpur)', 'ধর্মপাশা (Dharmapasha)', 'বিশ্বম্ভরপুর (Bishwamvarpur)', 'দিরাই (Dirai)', 'শাল্লা (Shalla)', 'জামালগঞ্জ (Jamalganj)', 'দোয়ারাবাজার (Dowarabazar)', 'শান্তিগঞ্জ (Shantiganj)'],

  // Rangpur
  rangpur: ['রংপুর সদর (Sadar)', 'কোতোয়ালি (Kotwali)', 'পীরগঞ্জ (Pirganj)', 'মিঠাপুকুর (Mithapukur)', 'গঙ্গাচড়া (Gangachhara)', 'বদরগঞ্জ (Badarganj)', 'কাউনিয়া (Kaunia)', 'পীরগাছা (Pirgachha)', 'তারাগঞ্জ (Taraganj)'],
  dinajpur: ['দিনাজপুর সদর (Sadar)', 'বীরগঞ্জ (Birganj)', 'ফুলবাড়ী (Fulbari)', 'বিরামপুর (Birampur)', 'পার্বতীপুর (Parbatipur)', 'বোচাগঞ্জ (Bochaganj)', 'কাহারোল (Kaharole)', 'নবাবগঞ্জ (Nawabganj)', 'ঘোড়াঘাট (Ghoraghat)', 'হাকিমপুর (Hakirmpur)', 'চিরিরবন্দর (Chirirbandar)', 'খানসামা (Khansama)', 'বিরল (Birol)'],
  gaibandha: ['গাইবান্ধা সদর (Sadar)', 'গোবিন্দগঞ্জ (Gobindaganj)', 'সুন্দরগঞ্জ (Sundarganj)', 'পলাশবাড়ী (Palashbari)', 'সাদুল্লাপুর (Sadullapur)', 'ফুলছড়ি (Fulchhari)', 'সাঘাটা (Saghata)'],
  kurigram: ['কুড়িগ্রাম সদর (Sadar)', 'নাগেশ্বরী (Nageshwari)', 'ভুরুঙ্গামারী (Bhurungamari)', 'উলিপুর (Ulipur)', 'চিলমারী (Chilmari)', 'রৌমারী (Roumari)', 'রাজিবপুর (Rajibpur)', 'ফুলবাড়ী (Fulbari)', 'রাজারহাট (Rajarhat)'],
  nilphamari: ['নীলফামারী সদর (Sadar)', 'সৈয়দপুর (Saidpur)', 'ডোমার (Domar)', 'ডিমলা (Dimla)', 'জলঢাকা (Jaldhaka)', 'কিশোরগঞ্জ (Kishoreganj)'],
  thakurgaon: ['ঠাকুরগাঁও সদর (Sadar)', 'পীরগঞ্জ (Pirganj)', 'বালিয়াডাঙ্গী (Baliadangi)', 'রাণীশংকৈল (Ranisankail)', 'হরিপুর (Haripur)'],
  lalmonirhat: ['লালমনিরহাট সদর (Sadar)', 'হাতীবান্ধা (Hatibandha)', 'পাটগ্রাম (Patgram)', 'কালীগঞ্জ (Kaliganj)', 'আদিতমারী (Aditmari)'],
  panchagarh: ['পঞ্চগড় সদর (Sadar)', 'তেঁতুলিয়া (Tetulia)', 'বোদা (Boda)', 'দেবীগঞ্জ (Debiganj)', 'আটোয়ারী (Atwari)'],

  // Mymensingh
  mymensingh: ['ময়মনসিংহ সদর (Sadar)', 'কোতোয়ালি (Kotwali)', 'মুক্তাগাছা (Muktagachha)', 'ত্রিশাল (Trishal)', 'ভালুকা (Bhaluka)', 'গফরগাঁও (Gafargaon)', 'ফুলবাড়িয়া (Fulbaria)', 'ঈশ্বরগঞ্জ (Ishwarganj)', 'নান্দাইল (Nandail)', 'গৌরীপুর (Gouripur)', 'হালুয়াঘাট (Haluaghat)', 'ধোবাউড়া (Dhobaura)', 'তারাকান্দা (Tarakanda)'],
  jamalpur: ['জামালপুর সদর (Sadar)', 'সরিষাবাড়ী (Sarishabari)', 'মেলান্দহ (Melandaha)', 'ইসলামপুর (Islampur)', 'দেওয়ানগঞ্জ (Dewanganj)', 'মাদারগঞ্জ (Madarganj)', 'বকশীগঞ্জ (Bakshiganj)'],
  netrokona: ['নেত্রকোণা সদর (Sadar)', 'কেন্দুয়া (Kendua)', 'মদন (Madan)', 'মোহনগঞ্জ (Mohanganj)', 'পূর্বধলা (Purbadhala)', 'দুর্গাপুর (Durgapur)', 'কলমাকান্দা (Kalmakanda)', 'বারহাট্টা (Barhatta)', 'আটপাড়া (Atpara)', 'খালিয়াজুরী (Khaliajuri)'],
  sherpur: ['শেরপুর সদর (Sadar)', 'নকলা (Nakla)', 'নালিতাবাড়ী (Nalitabari)', 'শ্রীবরদী (Sreebardi)', 'ঝিনাইগাতী (Jhenaigati)']
};

/**
 * Get all 64 districts in a flat array
 */
export const ALL_64_DISTRICTS = Object.values(BANGLADESH_LOCATIONS).flatMap(
  div => div.districts.map(d => ({ ...d, divisionEn: div.divisionEn, divisionBn: div.divisionBn }))
);

/**
 * Get districts by division key or name
 */
export const getDistrictsByDivision = (divisionKey) => {
  if (!divisionKey || divisionKey === 'all') return ALL_64_DISTRICTS;
  const key = divisionKey.toLowerCase().trim();
  if (BANGLADESH_LOCATIONS[key]) {
    return BANGLADESH_LOCATIONS[key].districts;
  }
  const found = Object.values(BANGLADESH_LOCATIONS).find(
    d => d.divisionEn.toLowerCase() === key || d.divisionBn === key
  );
  return found ? found.districts : [];
};

/**
 * Get Upazilas by District Key or Name
 */
export const getUpazilasByDistrict = (districtKeyOrName) => {
  if (!districtKeyOrName || districtKeyOrName === 'all') return [];
  const clean = districtKeyOrName.toLowerCase().replace(/[()]/g, ' ').trim();
  
  // 1. Direct key match
  for (const key in UPAZILA_DATA) {
    if (clean.includes(key)) {
      return UPAZILA_DATA[key];
    }
  }

  // 2. Match in all districts
  const matchedDist = ALL_64_DISTRICTS.find(d => 
    clean.includes(d.id.toLowerCase()) || 
    clean.includes(d.nameEn.toLowerCase()) || 
    clean.includes(d.nameBn)
  );

  if (matchedDist && UPAZILA_DATA[matchedDist.id]) {
    return UPAZILA_DATA[matchedDist.id];
  }

  return ['সদর / প্রধান এলাকা (Sadar / Main Area)', 'অন্যান্য এলাকা (Other Area)'];
};

/**
 * Search districts across all Bangladesh by query
 */
export const searchDistricts = (query, divisionKey = null) => {
  const list = divisionKey && divisionKey !== 'all' ? getDistrictsByDivision(divisionKey) : ALL_64_DISTRICTS;
  if (!query) return list;
  const q = query.toLowerCase().trim();
  return list.filter(d => 
    d.nameEn.toLowerCase().includes(q) || 
    d.nameBn.includes(q) ||
    d.id.toLowerCase().includes(q)
  );
};

/**
 * Strict Hierarchical Bangladesh Geo-Dataset (Bengali Canonical)
 * 8 Divisions -> 64 Districts -> Upazilas / Thanas
 */
export const BANGLADESH_GEO_HIERARCHY = {
  'ঢাকা': {
    districts: {
      'ঢাকা': ['ধানমন্ডি', 'মিরপুর', 'গুলশান', 'বনানী', 'উত্তরা', 'মোহাম্মদপুর', 'তেজগাঁও', 'মতিঝিল', 'শাহবাগ', 'সাভার', 'কেরানীগঞ্জ', 'ধামরাই', 'নবাবগঞ্জ', 'দোহার'],
      'গাজীপুর': ['গাজীপুর সদর', 'টঙ্গী', 'কালিয়াকৈর', 'শ্রীপুর', 'কালীগঞ্জ', 'কাপাসিয়া'],
      'নারায়ণগঞ্জ': ['নারায়ণগঞ্জ সদর', 'সিদ্ধিরগঞ্জ', 'ফতুল্লা', 'বন্দর', 'রূপগঞ্জ', 'সোনারগাঁও', 'আড়াইহাজার'],
      'নরসিংদী': ['নরসিংদী সদর', 'পলাশ', 'রায়পুরা', 'শিবপুর', 'বেলাবো', 'মনোহরদী'],
      'টাঙ্গাইল': ['টাঙ্গাইল সদর', 'মির্জাপুর', 'কালিহাতী', 'ঘাটাইল', 'মধুপুর', 'সখিপুর', 'গোপালপুর', 'দেলদুয়ার'],
      'কিশোরগঞ্জ': ['কিশোরগঞ্জ সদর', 'ভৈরব', 'বাজিতপুর', 'করিমগঞ্জ', 'কটিয়াদী', 'পাকুন্দিয়া'],
      'মানিকগঞ্জ': ['মানিকগঞ্জ সদর', 'সিংগাইর', 'সাটুরিয়া', 'শিবালয়', 'ঘিওর', 'দৌলতপুর'],
      'মুন্সীগঞ্জ': ['মুন্সীগঞ্জ সদর', 'শ্রীনগর', 'সিরাজদিখান', 'লৌহজং', 'গজারিয়া', 'টঙ্গীবাড়ী'],
      'ফরিদপুর': ['ফরিদপুর সদর', 'বোয়ালমারী', 'ভাঙ্গা', 'নগরকান্দা', 'মধুখালী', 'আলফাডাঙ্গা'],
      'গোপালগঞ্জ': ['গোপালগঞ্জ সদর', 'টুঙ্গিপাড়া', 'কোটালীপাড়া', 'কাশিয়ানী', 'মুকসুদপুর'],
      'মাদারীপুর': ['মাদারীপুর সদর', 'শিবচর', 'কালকিনি', 'রাজৈর', 'ডাসার'],
      'রাজবাড়ী': ['রাজবাড়ী সদর', 'পাংশা', 'বালিয়াকান্দি', 'গোয়ালন্দ', 'কালুখালী'],
      'শরীয়তপুর': ['শরীয়তপুর সদর', 'জাজিরা', 'নড়িয়া', 'ডামুড্যা', 'গোসাইরহাট', 'ভেদরগঞ্জ']
    }
  },
  'রাজশাহী': {
    districts: {
      'রাজশাহী': ['বোয়ালিয়া', 'মতিহার', 'রাজপাড়া', 'শাহ মখদুম', 'পবা', 'চারঘাট', 'বাঘা', 'গোদাগাড়ী', 'তানোর', 'পুঠিয়া', 'বাগমারা', 'দুর্গাপুর', 'মোহনপুর'],
      'বগুড়া': ['বগুড়া সদর', 'শেরপুর', 'শিবগঞ্জ', 'দুপচাঁচিয়া', 'গাবতলী', 'কাহালু', 'নন্দীগ্রাম', 'সারিয়াকান্দি', 'ধুনট', 'সোনাতলা', 'আদমদীঘি'],
      'পাবনা': ['পাবনা সদর', 'ঈশ্বরদী', 'সাঁথিয়া', 'সুজানগর', 'বেড়া', 'চাটমোহর', 'ফরিদপুর', 'ভাঙ্গুড়া', 'আটঘরিয়া'],
      'সিরাজগঞ্জ': ['সিরাজগঞ্জ সদর', 'শাহজাদপুর', 'উল্লাপাড়া', 'বেলকুচি', 'রায়গঞ্জ', 'কাজীপুর', 'তাড়াশ', 'কামারখন্দ', 'চৌহালী'],
      'নওগাঁ': ['নওগাঁ সদর', 'পত্নীতলা', 'মহাদেবপুর', 'ধামইরহাট', 'মান্দা', 'বদলগাছী', 'আত্রাই', 'রাণীনগর', 'নিয়ামতপুর', 'পোরশা', 'সাপাহার'],
      'নাটোর': ['নাটোর সদর', 'সিংড়া', 'বড়াইগ্রাম', 'গুরুদাসপুর', 'লালপুর', 'বাগাতিপাড়া', 'নলডাঙ্গা'],
      'চাঁপাইনবাবগঞ্জ': ['চাঁপাইনবাবগঞ্জ সদর', 'শিবগঞ্জ', 'গোমস্তাপুর', 'নাচোল', 'ভোলাহাট'],
      'জয়পুরহাট': ['জয়পুরহাট সদর', 'পাঁচবিবি', 'কালাই', 'ক্ষেতলাল', 'আক্কেলপুর']
    }
  },
  'চট্টগ্রাম': {
    districts: {
      'চট্টগ্রাম': ['পাঁচলাইশ', 'কোতোয়ালি', 'আগ্রাবাদ', 'হালিশহর', 'খুলশী', 'হাটহাজারী', 'সীতাকুণ্ড', 'পটিয়া', 'রাউজান', 'ফটিকছড়ি', 'আনোয়ারা', 'সন্দ্বীপ', 'চন্দনাইশ', 'লোহাগাড়া', 'বাঁশখালী'],
      'কক্সবাজার': ['কক্সবাজার সদর', 'টেকনাফ', 'উখিয়া', 'রামু', 'চকোরিয়া', 'মহেশখালী', 'পেকুয়া', 'কুতুবদিয়া'],
      'কুমিল্লা': ['কুমিল্লা আদর্শ সদর', 'কুমিল্লা সদর দক্ষিণ', 'চৌদ্দগ্রাম', 'লাকসাম', 'দাউদকান্দি', 'দেবীদ্বার', 'হোমনা', 'বরুড়া', 'বুড়িচং'],
      'ব্রাহ্মণবাড়িয়া': ['ব্রাহ্মণবাড়িয়া সদর', 'আশুগঞ্জ', 'সরাইল', 'কসবা', 'নবীনগর', 'বাঞ্ছারামপুর', 'নাসিরনগর'],
      'চাঁদপুর': ['চাঁদপুর সদর', 'হাজীগঞ্জ', 'শাহরাস্তি', 'মতলব উত্তর', 'মতলব দক্ষিণ', 'ফরিদগঞ্জ'],
      'ফেনী': ['ফেনী সদর', 'দাগনভূঞা', 'ছাগলনাইয়া', 'সোনাগাজী', 'পরশুরাম', 'ফুলগাজী'],
      'নোয়াখালী': ['নোয়াখালী সদর', 'বেগমগঞ্জ', 'চাটখিল', 'কোম্পানীগঞ্জ', 'হাতিয়া', 'সেনবাগ', 'সোনাইমুড়ী'],
      'লক্ষ্মীপুর': ['লক্ষ্মীপুর সদর', 'রায়পুর', 'রামগঞ্জ', 'রামগতি', 'কমলনগর'],
      'বান্দরবান': ['বান্দরবান সদর', 'রুমা', 'থানচি', 'রোয়াংছড়ি', 'লামা', 'আলীকদম', 'নাইক্ষ্যংছড়ি'],
      'খাগড়াছড়ি': ['খাগড়াছড়ি সদর', 'দীঘিনালা', 'পানছড়ি', 'মহালছড়ি', 'মাটিরাঙ্গা', 'মানিকছড়ি', 'রামগড়'],
      'রাঙ্গামাটি': ['রাঙ্গামাটি সদর', 'কাপ্তাই', 'বাঘাইছড়ি', 'বরকল', 'লংগদু', 'নানিয়ারচর', 'জুরাইছড়ি']
    }
  },
  'খুলনা': {
    districts: {
      'খুলনা': ['খুলনা সদর', 'সোনাডাঙ্গা', 'খালিশপুর', 'দৌলতপুর', 'খান জাহান আলী', 'ডুমুরিয়া', 'রূপসা', 'তেরখাদা', 'ফুলতলা', 'বটিয়াঘাটা', 'দাকোপ', 'কয়রা', 'পাইকগাছা'],
      'যশোর': ['যশোর সদর', 'ঝিকরগাছা', 'অভয়নগর', 'মণিরামপুর', 'কেশবপুর', 'বাঘারপাড়া', 'শার্শা', 'চৌগাছা'],
      'কুষ্টিয়া': ['কুষ্টিয়া সদর', 'কুমারখালী', 'ভেড়ামারা', 'মিরপুর', 'খোকসা', 'দৌলতপুর'],
      'ঝিনাইদহ': ['ঝিনাইদহ সদর', 'কালীগঞ্জ', 'শৈলকুপা', 'কোটচাঁদপুর', 'মহেশপুর', 'হরিণাকুণ্ডু'],
      'সাতক্ষীরা': ['সাতক্ষীরা সদর', 'শ্যামনগর', 'কালীগঞ্জ', 'আশাশুনি', 'তালা', 'কলারোয়া', 'দেবহাটা'],
      'বাগেরহাট': ['বাগেরহাট সদর', 'মোংলা', 'ফকিরহাট', 'মোল্লাহাট', 'রামপাল', 'কচুয়া', 'শরণখোলা', 'মোরেলগঞ্জ', 'চিতলমারী'],
      'চুয়াডাঙ্গা': ['চুয়াডাঙ্গা সদর', 'আলমডাঙ্গা', 'দামুড়হুদা', 'জীবননগর'],
      'মেহেরপুর': ['মেহেরপুর সদর', 'গাংনী', 'মুজিবনগর'],
      'মাগুরা': ['মাগুরা সদর', 'শ্রীপুর', 'শালিখা', 'মহম্মদপুর'],
      'নড়াইল': ['নড়াইল সদর', 'লোহাগড়া', 'কালিয়া']
    }
  },
  'বরিশাল': {
    districts: {
      'বরিশাল': ['কোতোয়ালি', 'বরিশাল সদর', 'বাবুগঞ্জ', 'বাকেরগঞ্জ', 'উজিরপুর', 'গৌরনদী', 'বানারীপাড়া', 'মেহেন্দীগঞ্জ', 'মুলাদী', 'হিজলা', 'আগৈলঝাড়া'],
      'পটুয়াখালী': ['পটুয়াখালী সদর', 'গলাচিপা', 'বাউফল', 'কলাপাড়া', 'মির্জাগঞ্জ', 'দুমকি', 'দশমিনা', 'রাঙ্গাবালী'],
      'ভোলা': ['ভোলা সদর', 'দৌলতখান', 'বোরহানউদ্দিন', 'তজুমদ্দিন', 'লালমোহন', 'চরফ্যাশন', 'মনপুরা'],
      'পিরোজপুর': ['পিরোজপুর সদর', 'ভান্ডারিয়া', 'মঠবাড়িয়া', 'নাজিরপুর', 'নেছারাবাদ', 'কাউখালী', 'ইন্দুরকানী'],
      'বরগুনা': ['বরগুনা সদর', 'আমতলী', 'পাথরঘাটা', 'বেতাগী', 'বামনা', 'তালতলী'],
      'ঝালকাঠি': ['ঝালকাঠি সদর', 'নলছিটি', 'রাজাপুর', 'কাঠালিয়া']
    }
  },
  'সিলেট': {
    districts: {
      'সিলেট': ['কোতোয়ালি', 'আম্বরখানা', 'সিলেট সদর', 'দক্ষিণ সুরমা', 'গোলাপগঞ্জ', 'বিয়ানীবাজার', 'জৈন্তাপুর', 'কানাইঘাট', 'জকিগঞ্জ', 'বিশ্বনাথ', 'ওসমানীনগর', 'বালাগঞ্জ', 'ফেঞ্চুগঞ্জ', 'কোম্পানীগঞ্জ', 'গোয়াইনঘাট'],
      'মৌলভীবাজার': ['মৌলভীবাজার সদর', 'শ্রীমঙ্গল', 'কমলগঞ্জ', 'কুলাউড়া', 'বড়লেখা', 'রাজনগর', 'জুড়ী'],
      'হবিগঞ্জ': ['হবিগঞ্জ সদর', 'মাধবপুর', 'চুনারুঘাট', 'বাহুবল', 'নবীগঞ্জ', 'বানিয়াচং', 'লাখাই', 'আজমিরীগঞ্জ', 'শায়েস্তাগঞ্জ'],
      'সুনামগঞ্জ': ['সুনামগঞ্জ সদর', 'ছাতক', 'জগন্নাথপুর', 'তাহিরপুর', 'ধর্মপাশা', 'বিশ্বম্ভরপুর', 'দিরাই', 'শাল্লা', 'জামালগঞ্জ', 'দোয়ারাবাজার', 'শান্তিগঞ্জ']
    }
  },
  'রংপুর': {
    districts: {
      'রংপুর': ['রংপুর সদর', 'কোতোয়ালি', 'পীরগঞ্জ', 'মিঠাপুকুর', 'গঙ্গাচড়া', 'বদরগঞ্জ', 'কাউনিয়া', 'পীরগাছা', 'তারাগঞ্জ'],
      'দিনাজপুর': ['দিনাজপুর সদর', 'বীরগঞ্জ', 'ফুলবাড়ী', 'বিরামপুর', 'পার্বতীপুর', 'বোচাগঞ্জ', 'কাহারোল', 'নবাবগঞ্জ', 'ঘোড়াঘাট', 'হাকিমপুর', 'চিরিরবন্দর', 'খানসামা', 'বিরল'],
      'গাইবান্ধা': ['গাইবান্ধা সদর', 'গোবিন্দগঞ্জ', 'সুন্দরগঞ্জ', 'পলাশবাড়ী', 'সাদুল্লাপুর', 'ফুলছড়ি', 'সাঘাটা'],
      'কুড়িগ্রাম': ['কুড়িগ্রাম সদর', 'নাগেশ্বরী', 'ভুরুঙ্গামারী', 'উলিপুর', 'চিলমারী', 'রৌমারী', 'রাজিবপুর', 'ফুলবাড়ী', 'রাজারহাট'],
      'নীলফামারী': ['নীলফামারী সদর', 'সৈয়দপুর', 'ডোমার', 'ডিমলা', 'জলঢাকা', 'কিশোরগঞ্জ'],
      'ঠাকুরগাঁও': ['ঠাকুরগাঁও সদর', 'পীরগঞ্জ', 'বালিয়াডাঙ্গী', 'রাণীশংকৈল', 'হরিপুর'],
      'লালমনিরহাট': ['লালমনিরহাট সদর', 'হাতীবান্ধা', 'পাটগ্রাম', 'কালীগঞ্জ', 'আদিতমারী'],
      'পঞ্চগড়': ['পঞ্চগড় সদর', 'তেঁতুলিয়া', 'বোদা', 'দেবীগঞ্জ', 'আটোয়ারী']
    }
  },
  'ময়মনসিংহ': {
    districts: {
      'ময়মনসিংহ': ['ময়মনসিংহ সদর', 'কোতোয়ালি', 'মুক্তাগাছা', 'ত্রিশাল', 'ভালুকা', 'গফরগাঁও', 'ফুলবাড়িয়া', 'ঈশ্বরগঞ্জ', 'নান্দাইল', 'গৌরীপুর', 'হালুয়াঘাট', 'ধোবাউড়া', 'তারাকান্দা'],
      'জামালপুর': ['জামালপুর সদর', 'সরিষাবাড়ী', 'মেলান্দহ', 'ইসলামপুর', 'দেওয়ানগঞ্জ', 'মাদারগঞ্জ', 'বকশীগঞ্জ'],
      'নেত্রকোণা': ['নেত্রকোণা সদর', 'কেন্দুয়া', 'মদন', 'মোহনগঞ্জ', 'পূর্বধলা', 'দুর্গাপুর', 'কলমাকান্দা', 'বারহাট্টা', 'আটপাড়া', 'খালিয়াজুরী'],
      'শেরপুর': ['শেরপুর সদর', 'নকলা', 'নালিতাবাড়ী', 'শ্রীবরদী', 'ঝিনাইগাতী']
    }
  }
};

/**
 * Get list of all 8 Division names in Bengali
 */
export const getDivisionList = () => Object.keys(BANGLADESH_GEO_HIERARCHY);

/**
 * Resolve canonical Bengali division name from any input (id, English, Bengali)
 */
export const resolveDivisionCanonical = (divInput) => {
  if (!divInput) return 'ঢাকা';
  const clean = divInput.toString().toLowerCase().trim();
  for (const div in BANGLADESH_GEO_HIERARCHY) {
    if (clean.includes(div.toLowerCase()) || div.toLowerCase().includes(clean)) return div;
  }
  if (BANGLADESH_LOCATIONS[clean]) {
    return BANGLADESH_LOCATIONS[clean].divisionBn;
  }
  return 'ঢাকা';
};

/**
 * Get districts for division
 */
export const getDistrictsByDivisionCanonical = (divInput) => {
  const divName = resolveDivisionCanonical(divInput);
  if (BANGLADESH_GEO_HIERARCHY[divName]) {
    return Object.keys(BANGLADESH_GEO_HIERARCHY[divName].districts);
  }
  return Object.keys(BANGLADESH_GEO_HIERARCHY['ঢাকা'].districts);
};

/**
 * Get upazilas for district
 */
export const getUpazilasByDistrictCanonical = (divInput, distInput) => {
  const divName = resolveDivisionCanonical(divInput);
  if (!distInput) {
    const defaultDists = getDistrictsByDivisionCanonical(divName);
    distInput = defaultDists[0] || 'ঢাকা';
  }
  const cleanDist = distInput.toString().replace(/[()]/g, ' ').trim().toLowerCase();

  const divObj = BANGLADESH_GEO_HIERARCHY[divName];
  if (divObj) {
    for (const dist in divObj.districts) {
      if (cleanDist.includes(dist.toLowerCase()) || dist.toLowerCase().includes(cleanDist)) {
        return divObj.districts[dist];
      }
    }
  }

  // Cross-check all divisions
  for (const d in BANGLADESH_GEO_HIERARCHY) {
    for (const dist in BANGLADESH_GEO_HIERARCHY[d].districts) {
      if (cleanDist.includes(dist.toLowerCase()) || dist.toLowerCase().includes(cleanDist)) {
        return BANGLADESH_GEO_HIERARCHY[d].districts[dist];
      }
    }
  }

  return ['সদর', 'প্রধান এলাকা'];
};

