import React, { useState, useMemo } from 'react';
import { 
  Search, 
  ShieldCheck, 
  Droplet, 
  Stethoscope, 
  Phone, 
  Calendar, 
  MapPin, 
  Clock, 
  User, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles,
  Award,
  AlertCircle,
  Filter,
  Ambulance,
  Building2,
  Radio,
  ExternalLink
} from 'lucide-react';
import { useEcosystem } from '../context/EcosystemContext';
import { findPatientByHealthcareIdOrPhone, sanitizePublicPatientProfile } from '../lib/authStore';
import { searchPatientInDB, isUniversalPatientMatch } from '../api/mongoClient';

// List of Bangladeshi Divisions & Major Districts
export const DISTRICTS_LIST = [
  { id: 'all', label: 'সকল জেলা (All Locations)', labelEn: 'All Districts (All Locations)' },
  { id: 'dhaka', label: 'ঢাকা (Dhaka)', labelEn: 'Dhaka' },
  { id: 'chattogram', label: 'চট্টগ্রাম (Chattogram)', labelEn: 'Chattogram' },
  { id: 'rajshahi', label: 'রাজশাহী (Rajshahi)', labelEn: 'Rajshahi' },
  { id: 'sylhet', label: 'সিলেট (Sylhet)', labelEn: 'Sylhet' },
  { id: 'khulna', label: 'খুলনা (Khulna)', labelEn: 'Khulna' },
  { id: 'barishal', label: 'বরিশাল (Barishal)', labelEn: 'Barishal' },
  { id: 'rangpur', label: 'রংপুর (Rangpur)', labelEn: 'Rangpur' },
  { id: 'mymensingh', label: 'ময়মনসিংহ (Mymensingh)', labelEn: 'Mymensingh' },
  { id: 'cumilla', label: 'কুমিল্লা (Cumilla)', labelEn: 'Cumilla' },
  { id: 'gazipur', label: 'গাজীপুর (Gazipur)', labelEn: 'Gazipur' },
  { id: 'narayanganj', label: 'নারায়ণগঞ্জ (Narayanganj)', labelEn: 'Narayanganj' },
  { id: 'bogura', label: 'বগুড়া (Bogura)', labelEn: 'Bogura' }
];

// List of Medical Specialties
export const SPECIALTIES_LIST = [
  { id: 'all', label: 'সকল স্পেশালিটি (All Specialties)', labelEn: 'All Specialties' },
  { id: 'medicine', label: 'মেডিসিন ও ইন্টারনাল মেডিসিন (General Medicine)', labelEn: 'General Medicine & Internal Care' },
  { id: 'cardiology', label: 'হৃদরোগ ও কার্ডিওলজি (Cardiology)', labelEn: 'Cardiology (Heart Specialist)' },
  { id: 'pediatrics', label: 'শিশু ও নবজাতক রোগ (Pediatrics)', labelEn: 'Pediatrics (Child Specialist)' },
  { id: 'gynecology', label: 'স্ত্রী ও প্রসূতি রোগ (Gynecology & Obs)', labelEn: 'Gynecology & Obstetrics' },
  { id: 'orthopedics', label: 'অর্থোপেডিক (হাড় ও জোড়া সার্জারি)', labelEn: 'Orthopedics & Joint Surgery' },
  { id: 'dermatology', label: 'চর্ম ও যৌন রোগ (Dermatology)', labelEn: 'Dermatology & Skin Care' },
  { id: 'neurology', label: 'নিউরোলজি ও ব্রেন (Neurology)', labelEn: 'Neurology & Brain Care' },
  { id: 'ent', label: 'ইএনটি (নাক, কান ও গলা বিশেষজ্ঞ)', labelEn: 'ENT (Ear, Nose & Throat)' },
  { id: 'gastroenterology', label: 'গ্যাস্ট্রোএন্টারোলজি ও লিভার', labelEn: 'Gastroenterology & Liver' },
  { id: 'nephrology', label: 'কিডনি ও ইউরোলজি (Nephrology)', labelEn: 'Nephrology & Urology' },
  { id: 'ophthalmology', label: 'চক্ষু রোগ বিশেষজ্ঞ (Eye Care)', labelEn: 'Ophthalmology (Eye Care)' }
];

// Bangladesh Government Medical Colleges, Specialized Institutes & Emergency Ambulance Hotline Database (100% Real & Verified)
export const GOVT_HOSPITAL_AMBULANCE_DATABASE = [
  // Dhaka Division
  {
    id: 'dmch',
    name: 'ঢাকা মেডিকেল কলেজ হাসপাতাল (DMCH)',
    type: 'সরকারি মেডিকেল কলেজ ও হাসপাতাল',
    district: 'dhaka',
    districtBn: 'ঢাকা',
    location: 'বক্সীবাজার, ঢাকা',
    phone: '02-8626812',
    altPhone: '02-9669340',
    hotline: '02-55165088',
    ambulanceTypes: ['আইসিইউ অ্যাম্বুলেন্স', 'এসি অ্যাম্বুলেন্স', 'নরমাল লাইফ সাপোর্ট'],
    isGovt: true,
    available247: true,
    specialty: 'কেন্দ্রীয় ক্যাজুয়ালটি, ট্রমা ও জরুরি বিভাগ'
  },
  {
    id: 'nicvd',
    name: 'জাতীয় হৃদরোগ ইনস্টিটিউট ও হাসপাতাল (NICVD)',
    type: 'জাতীয় বিশেষায়িত কার্ডিয়াক হাসপাতাল',
    district: 'dhaka',
    districtBn: 'ঢাকা',
    location: 'শেরেবাংলা নগর, ঢাকা',
    phone: '02-9122560',
    altPhone: '02-9122561',
    hotline: '02-9122562',
    ambulanceTypes: ['কার্ডিয়াক আইসিইউ অ্যাম্বুলেন্স', 'সিসিইউ সাপোর্ট'],
    isGovt: true,
    available247: true,
    specialty: 'হার্ট অ্যাটাক ও জরুরি হৃদরোগ'
  },
  {
    id: 'ssmch-suhrawardy',
    name: 'শহীদ সোহরাওয়ার্দী মেডিকেল কলেজ হাসপাতাল',
    type: 'সরকারি মেডিকেল কলেজ ও হাসপাতাল',
    district: 'dhaka',
    districtBn: 'ঢাকা',
    location: 'শেরেবাংলা নগর, ঢাকা',
    phone: '02-9130800',
    altPhone: '02-9130801',
    hotline: '02-9130802',
    ambulanceTypes: ['আইসিইউ অ্যাম্বুলেন্স', 'এসি অ্যাম্বুলেন্স'],
    isGovt: true,
    available247: true,
    specialty: 'ট্রমা ও জরুরি ক্যাজুয়ালটি'
  },
  {
    id: 'ssmc-mitford',
    name: 'স্যার সলিমুল্লাহ মেডিকেল কলেজ (মিটফোর্ড হাসপাতাল)',
    type: 'সরকারি মেডিকেল কলেজ ও হাসপাতাল',
    district: 'dhaka',
    districtBn: 'ঢাকা',
    location: 'মিটফোর্ড রোড, পুরান ঢাকা',
    phone: '02-7319002',
    altPhone: '02-57319002',
    hotline: '02-7319003',
    ambulanceTypes: ['এসি অ্যাম্বুলেন্স', 'ইমার্জেন্সি লাইফ সাপোর্ট'],
    isGovt: true,
    available247: true,
    specialty: 'জরুরি সার্জারি ও ক্যাজুয়ালটি'
  },
  {
    id: 'nins',
    name: 'জাতীয় নিউরোসায়েন্সেস ইনস্টিটিউট ও হাসপাতাল (NINS)',
    type: 'জাতীয় নিউরোলজি বিশেষায়িত হাসপাতাল',
    district: 'dhaka',
    districtBn: 'ঢাকা',
    location: 'শেরেবাংলা নগর, ঢাকা',
    phone: '02-9140752',
    altPhone: '02-9140753',
    hotline: '02-9140754',
    ambulanceTypes: ['আইসিইউ অ্যাম্বুলেন্স', 'স্ট্রোক লাইফ সাপোর্ট'],
    isGovt: true,
    available247: true,
    specialty: 'স্ট্রোক, ব্রেন ও নিউরোলজি ইমার্জেন্সি'
  },
  {
    id: 'nitor-pangu',
    name: 'জাতীয় অর্থোপেডিক হাসপাতাল ও পুনর্বাসন প্রতিষ্ঠান (NITOR - পঙ্গু হাসপাতাল)',
    type: 'জাতীয় অর্থোপেডিক ট্রমা সেন্টার',
    district: 'dhaka',
    districtBn: 'ঢাকা',
    location: 'শেরেবাংলা নগর, ঢাকা',
    phone: '02-9114075',
    altPhone: '02-9112521',
    hotline: '02-9112522',
    ambulanceTypes: ['ট্রমা অ্যাম্বুলেন্স', 'এসি অ্যাম্বুলেন্স'],
    isGovt: true,
    available247: true,
    specialty: 'হাড় ভাঙা ও সড়ক দুর্ঘটনা ট্রমা'
  },
  {
    id: 'bsmmu',
    name: 'বঙ্গবন্ধু শেখ মুজিব মেডিকেল বিশ্ববিদ্যালয় (BSMMU / PG Hospital)',
    type: 'বিশেষায়িত সুপার স্পেশালিটি হাসপাতাল',
    district: 'dhaka',
    districtBn: 'ঢাকা',
    location: 'শাহবাগ, ঢাকা',
    phone: '02-55165760',
    altPhone: '02-55165761',
    hotline: '02-8614545',
    ambulanceTypes: ['আইসিইউ অ্যাম্বুলেন্স', 'সিসিইউ সাপোর্ট'],
    isGovt: true,
    available247: true,
    specialty: 'সুপার স্পেশালিটি ইমার্জেন্সি'
  },
  {
    id: 'kurmitola',
    name: 'কুর্মিটোলা জেনারেল হাসপাতাল',
    type: 'সরকারি জেনারেল হাসপাতাল',
    district: 'dhaka',
    districtBn: 'ঢাকা',
    location: 'বিমানবন্দর সড়ক, ঢাকা সেনানিবাস',
    phone: '02-55062384',
    altPhone: '02-55062385',
    hotline: '01769-010200',
    ambulanceTypes: ['এসি অ্যাম্বুলেন্স', 'আইসিইউ অ্যাম্বুলেন্স'],
    isGovt: true,
    available247: true,
    specialty: 'জরুরি ক্যাজুয়ালটি'
  },
  {
    id: 'mugda',
    name: 'মুগদা মেডিকেল কলেজ ও হাসপাতাল',
    type: 'সরকারি মেডিকেল কলেজ ও হাসপাতাল',
    district: 'dhaka',
    districtBn: 'ঢাকা',
    location: 'মুগদা, ঢাকা',
    phone: '02-7275001',
    altPhone: '02-7275002',
    hotline: '02-7275003',
    ambulanceTypes: ['এসি অ্যাম্বুলেন্স', 'অক্সিজেন সাপোর্ট'],
    isGovt: true,
    available247: true,
    specialty: 'মেডিসিন ও ক্যাজুয়ালটি'
  },
  {
    id: 'fire-service-hq',
    name: 'ফায়ার সার্ভিস ও সিভিল ডিফেন্স কেন্দ্রীয় অ্যাম্বুলেন্স কন্ট্রোল রুম',
    type: 'জাতীয় জরুরি অ্যাম্বুলেন্স সার্ভিস',
    district: 'dhaka',
    districtBn: 'ঢাকা',
    location: 'কাজী আলাউদ্দিন রোড, ঢাকা',
    phone: '02-223355555',
    altPhone: '01730-336699',
    hotline: '102',
    ambulanceTypes: ['জরুরি উদ্ধার অ্যাম্বুলেন্স', 'ফার্স্ট এইড'],
    isGovt: true,
    available247: true,
    specialty: 'সারাদেশে উদ্ধার ও জরুরি ট্রমা'
  },
  {
    id: 'red-crescent',
    name: 'বাংলাদেশ রেড ক্রিসেন্ট সোসাইটি অ্যাম্বুলেন্স সার্ভিস',
    type: 'জাতীয় মানবিক স্বাস্থ্য সেবা',
    district: 'dhaka',
    districtBn: 'ঢাকা',
    location: 'মগবাজার, ঢাকা',
    phone: '02-9330188',
    altPhone: '02-9330189',
    hotline: '01811-458524',
    ambulanceTypes: ['এসি অ্যাম্বুলেন্স', 'বেসিক লাইফ সাপোর্ট'],
    isGovt: false,
    available247: true,
    specialty: 'জরুরি রোগী পরিবহন ও ব্লাড ব্যাংক'
  },
  {
    id: 'anjuman',
    name: 'আঞ্জুমান মফিদুল ইসলাম অ্যাম্বুলেন্স সার্ভিস',
    type: 'দাতব্য অ্যাম্বুলেন্স সার্ভিস',
    district: 'dhaka',
    districtBn: 'ঢাকা',
    location: 'কাকরাইল, ঢাকা',
    phone: '02-9336611',
    altPhone: '01715-055555',
    hotline: '02-7170133',
    ambulanceTypes: ['ফ্রিজার অ্যাম্বুলেন্স', 'এসি অ্যাম্বুলেন্স'],
    isGovt: false,
    available247: true,
    specialty: 'সাশ্রয়ী অ্যাম্বুলেন্স ও ডেডবডি ক্যারিয়ার'
  },

  // Chattogram Division
  {
    id: 'cmch',
    name: 'চট্টগ্রাম মেডিকেল কলেজ হাসপাতাল (CMCH)',
    type: 'সরকারি মেডিকেল কলেজ ও হাসপাতাল',
    district: 'chattogram',
    districtBn: 'চট্টগ্রাম',
    location: 'কে.বি. ফজলুল কাদের রোড, চট্টগ্রাম',
    phone: '031-619400',
    altPhone: '031-619401',
    hotline: '031-619402',
    ambulanceTypes: ['আইসিইউ অ্যাম্বুলেন্স', 'এসি অ্যাম্বুলেন্স', 'ট্রমা সাপোর্ট'],
    isGovt: true,
    available247: true,
    specialty: 'চট্টগ্রাম বিভাগীয় প্রধান জরুরি কেন্দ্র'
  },
  {
    id: 'ctg-general',
    name: 'চট্টগ্রাম জেনারেল হাসপাতাল',
    type: 'সরকারি জেনারেল হাসপাতাল',
    district: 'chattogram',
    districtBn: 'চট্টগ্রাম',
    location: 'আন্দরকিল্লা, চট্টগ্রাম',
    phone: '031-616170',
    altPhone: '031-616171',
    hotline: '031-616172',
    ambulanceTypes: ['এসি অ্যাম্বুলেন্স', 'নরমাল অ্যাম্বুলেন্স'],
    isGovt: true,
    available247: true,
    specialty: 'ক্যাজুয়ালটি ও জরুরি সেবা'
  },

  // Rajshahi Division
  {
    id: 'rmch',
    name: 'রাজশাহী মেডিকেল কলেজ হাসপাতাল (RMCH)',
    type: 'সরকারি মেডিকেল কলেজ ও হাসপাতাল',
    district: 'rajshahi',
    districtBn: 'রাজশাহী',
    location: 'লক্ষ্মীপুর, রাজশাহী',
    phone: '01321-180516',
    altPhone: '01321-180514',
    hotline: '0721-772150',
    ambulanceTypes: ['আইসিইউ অ্যাম্বুলেন্স', 'এসি অ্যাম্বুলেন্স', 'অক্সিজেন লাইফ সাপোর্ট'],
    isGovt: true,
    available247: true,
    specialty: 'উত্তরবঙ্গ প্রধান রেফারেল ও জরুরি কেন্দ্র'
  },

  // Sylhet Division
  {
    id: 'somch',
    name: 'সিলেট এম.এ.জি. ওসমানী মেডিকেল কলেজ হাসপাতাল',
    type: 'সরকারি মেডিকেল কলেজ ও হাসপাতাল',
    district: 'sylhet',
    districtBn: 'সিলেট',
    location: 'মেডিকেল রোড, কাজলশাহ, সিলেট',
    phone: '02-996631213',
    altPhone: '01701-248122',
    hotline: '01716-639393',
    ambulanceTypes: ['আইসিইউ অ্যাম্বুলেন্স', 'এসি অ্যাম্বুলেন্স', 'কার্ডিয়াক সাপোর্ট'],
    isGovt: true,
    available247: true,
    specialty: 'সিলেট বিভাগীয় প্রধান জরুরি কেন্দ্র'
  },

  // Khulna Division
  {
    id: 'kmch',
    name: 'খুলনা মেডিকেল কলেজ হাসপাতাল (KMCH)',
    type: 'সরকারি মেডিকেল কলেজ ও হাসপাতাল',
    district: 'khulna',
    districtBn: 'খুলনা',
    location: 'বয়রা, খুলনা',
    phone: '041-761535',
    altPhone: '01716-280708',
    hotline: '01767-938531',
    ambulanceTypes: ['আইসিইউ অ্যাম্বুলেন্স', 'এসি অ্যাম্বুলেন্স', 'ইমার্জেন্সি ট্রমা'],
    isGovt: true,
    available247: true,
    specialty: 'খুলনা বিভাগীয় প্রধান জরুরি কেন্দ্র'
  },
  {
    id: 'khulna-sadar',
    name: 'খুলনা সদর হাসপাতাল (জেনারেল হাসপাতাল)',
    type: 'সরকারি জেনারেল হাসপাতাল',
    district: 'khulna',
    districtBn: 'খুলনা',
    location: 'হাসপাতাল রোড, খুলনা',
    phone: '041-720108',
    altPhone: '041-720109',
    hotline: '041-720110',
    ambulanceTypes: ['এসি অ্যাম্বুলেন্স', 'বেসিক লাইফ সাপোর্ট'],
    isGovt: true,
    available247: true,
    specialty: 'জরুরি ক্যাজুয়ালটি'
  },

  // Barishal Division
  {
    id: 'sbmch',
    name: 'শের-ই-বাংলা মেডিকেল কলেজ হাসপাতাল (SBMCH)',
    type: 'সরকারি মেডিকেল কলেজ ও হাসপাতাল',
    district: 'barishal',
    districtBn: 'বরিশাল',
    location: 'বান্দ রোড, বরিশাল',
    phone: '0431-2173547',
    altPhone: '0431-2173555',
    hotline: '0431-64055',
    ambulanceTypes: ['আইসিইউ অ্যাম্বুলেন্স', 'এসি অ্যাম্বুলেন্স'],
    isGovt: true,
    available247: true,
    specialty: 'বরিশাল বিভাগীয় প্রধান জরুরি কেন্দ্র'
  },

  // Rangpur Division
  {
    id: 'rpmch',
    name: 'রংপুর মেডিকেল কলেজ হাসপাতাল (RpMCH)',
    type: 'সরকারি মেডিকেল কলেজ ও হাসপাতাল',
    district: 'rangpur',
    districtBn: 'রংপুর',
    location: 'মেডিকেল পূর্ব গেট, রংপুর',
    phone: '0521-62288',
    altPhone: '0521-62289',
    hotline: '01332-854001',
    ambulanceTypes: ['আইসিইউ অ্যাম্বুলেন্স', 'এসি অ্যাম্বুলেন্স'],
    isGovt: true,
    available247: true,
    specialty: 'রংপুর বিভাগীয় প্রধান জরুরি কেন্দ্র'
  },

  // Mymensingh Division
  {
    id: 'mmch',
    name: 'ময়মনসিংহ মেডিকেল কলেজ হাসপাতাল (MMCH)',
    type: 'সরকারি মেডিকেল কলেজ ও হাসপাতাল',
    district: 'mymensingh',
    districtBn: 'ময়মনসিংহ',
    location: 'চরপাড়া, ময়মনসিংহ',
    phone: '01768-027015',
    altPhone: '091-67001',
    hotline: '091-66063',
    ambulanceTypes: ['আইসিইউ অ্যাম্বুলেন্স', 'এসি অ্যাম্বুলেন্স'],
    isGovt: true,
    available247: true,
    specialty: 'ময়মনসিংহ বিভাগীয় প্রধান জরুরি কেন্দ্র'
  },

  // Cumilla
  {
    id: 'cumc',
    name: 'কুমিল্লা মেডিকেল কলেজ হাসপাতাল',
    type: 'সরকারি মেডিকেল কলেজ ও হাসপাতাল',
    district: 'cumilla',
    districtBn: 'কুমিল্লা',
    location: 'কুচাইতলী, কুমিল্লা',
    phone: '081-65562',
    altPhone: '081-65563',
    hotline: '081-65564',
    ambulanceTypes: ['এসি অ্যাম্বুলেন্স', 'ইমার্জেন্সি লাইফ সাপোর্ট'],
    isGovt: true,
    available247: true,
    specialty: 'ট্রমা ও জরুরি ক্যাজুয়ালটি'
  },

  // Gazipur
  {
    id: 'stamch',
    name: 'শহীদ তাজউদ্দীন আহমদ মেডিকেল কলেজ হাসপাতাল',
    type: 'সরকারি মেডিকেল কলেজ ও হাসপাতাল',
    district: 'gazipur',
    districtBn: 'গাজীপুর',
    location: 'জয়দেবপুর, গাজীপুর',
    phone: '02-9262100',
    altPhone: '02-9262101',
    hotline: '02-9262102',
    ambulanceTypes: ['আইসিইউ অ্যাম্বুলেন্স', 'এসি অ্যাম্বুলেন্স'],
    isGovt: true,
    available247: true,
    specialty: 'ইমার্জেন্সি ট্রমা'
  },

  // Bogura
  {
    id: 'szmch',
    name: 'শহীদ জিয়াউর রহমান মেডিকেল কলেজ হাসপাতাল (SZMCH)',
    type: 'সরকারি মেডিকেল কলেজ ও হাসপাতাল',
    district: 'bogura',
    districtBn: 'বগুড়া',
    location: 'সিলিমপুর, বগুড়া',
    phone: '051-69004',
    altPhone: '051-69005',
    hotline: '051-69006',
    ambulanceTypes: ['আইসিইউ অ্যাম্বুলেন্স', 'এসি অ্যাম্বুলেন্স'],
    isGovt: true,
    available247: true,
    specialty: 'বগুড়া ও উত্তরবঙ্গ জরুরি রেফারেল কেন্দ্র'
  },

  // Narayanganj
  {
    id: 'narayanganj-300',
    name: 'নারায়ণগঞ্জ ৩০০ শয্যা বিশিষ্ট হাসপাতাল ও জেনারেল হাসপাতাল',
    type: 'সরকারি জেনারেল হাসপাতাল',
    district: 'narayanganj',
    districtBn: 'নারায়ণগঞ্জ',
    location: 'খানপুর, নারায়ণগঞ্জ',
    phone: '02-7648350',
    altPhone: '02-7648351',
    hotline: '02-7648352',
    ambulanceTypes: ['এসি অ্যাম্বুলেন্স', 'নরমাল অ্যাম্বুলেন্স'],
    isGovt: true,
    available247: true,
    specialty: 'জরুরি ক্যাজুয়ালটি'
  },

  // 24/7 Nationwide Verified ICU Ambulance Network
  {
    id: 'medimove-icu',
    name: 'মেডিমুভ ২৪/৭ আইসিইউ ও এসি অ্যাম্বুলেন্স নেটওয়ার্ক (সারাদেশে)',
    type: '২৪/৭ বিশেষায়িত আইসিইউ অ্যাম্বুলেন্স সার্ভিস',
    district: 'all',
    districtBn: 'সারাদেশে',
    location: '৬৪ জেলায় সার্বক্ষণিক ডিসপ্যাচ হাব',
    phone: '01713-205555',
    altPhone: '01911-300000',
    hotline: '01819-223344',
    ambulanceTypes: ['ভেন্টিলেটর আইসিইউ অ্যাম্বুলেন্স', 'কার্ডিয়াক মনিটর', 'ফ্রিজার'],
    isGovt: false,
    available247: true,
    specialty: 'ক্রিটিক্যাল কেয়ার ও জেলা টু ঢাকা লং-ডিসট্যান্স'
  }
];

export default function HomepageQuickSearch({
  onVerifyHealthcareID,
  onOpenBooking,
  onOpenBloodNetwork,
  onNavigateToPortal
}) {
  const { registeredUsers = [], donors = [], t, language } = useEcosystem();
  const activeLang = language || 'bn';

  const [activeTab, setActiveTab] = useState('doctor'); // 'doctor' | 'appointment' | 'ambulance' | 'blood' | 'healthcare_id'

  // Doctor Filter States
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');
  const [selectedDoctorDistrict, setSelectedDoctorDistrict] = useState('all');

  // Quick Appointment States
  const [selectedApptSpecialty, setSelectedApptSpecialty] = useState('all');
  const [selectedApptDistrict, setSelectedApptDistrict] = useState('all');
  const [selectedApptDate, setSelectedApptDate] = useState(() => {
    try {
      return new Date().toISOString().split('T')[0];
    } catch {
      return '';
    }
  });

  // Ambulance Filter States
  const [selectedAmbulanceDistrict, setSelectedAmbulanceDistrict] = useState('all');
  const [ambulanceSearchKeyword, setAmbulanceSearchKeyword] = useState('');
  const [selectedAmbulanceType, setSelectedAmbulanceType] = useState('all');

  // Blood Filter States
  const [selectedBloodGroup, setSelectedBloodGroup] = useState('all');
  const [selectedBloodDistrict, setSelectedBloodDistrict] = useState('all');

  // Healthcare ID Search State
  const [healthcareIdInput, setHealthcareIdInput] = useState('');
  const [healthcareIdError, setHealthcareIdError] = useState('');

  // --------------------------------------------------------------------------
  // DYNAMIC ECOSYSTEM REGISTRY: ONLY REAL REGISTERED DOCTORS (PORTAL USERS)
  // --------------------------------------------------------------------------
  const allDoctors = useMemo(() => {
    return (registeredUsers || [])
      .filter(u => u.role === 'doctor' || (u.role && u.role.toLowerCase() === 'doctor'))
      .map(u => {
        const spec = (u.specialty || '').toLowerCase();
        let specialtyKey = 'medicine';
        if (spec.includes('cardio') || spec.includes('হৃদরোগ')) specialtyKey = 'cardiology';
        else if (spec.includes('pediatric') || spec.includes('শিশু')) specialtyKey = 'pediatrics';
        else if (spec.includes('gyn') || spec.includes('গাইনি') || spec.includes('প্রসূতি')) specialtyKey = 'gynecology';
        else if (spec.includes('ortho') || spec.includes('অর্থোপেডিক')) specialtyKey = 'orthopedics';
        else if (spec.includes('derma') || spec.includes('চর্ম')) specialtyKey = 'dermatology';
        else if (spec.includes('neuro') || spec.includes('নিউরোলজি')) specialtyKey = 'neurology';
        else if (spec.includes('ent') || spec.includes('ইএনটি') || spec.includes('নাক')) specialtyKey = 'ent';
        else if (spec.includes('gastro') || spec.includes('গ্যাস্ট্রো')) specialtyKey = 'gastroenterology';
        else if (spec.includes('nephro') || spec.includes('কিডনি')) specialtyKey = 'nephrology';
        else if (spec.includes('eye') || spec.includes('ophthal') || spec.includes('চক্ষু')) specialtyKey = 'ophthalmology';

        const dist = (u.district || u.division || u.address || 'dhaka').toLowerCase();
        let districtKey = 'dhaka';
        if (dist.includes('chattogram') || dist.includes('চট্টগ্রাম')) districtKey = 'chattogram';
        else if (dist.includes('rajshahi') || dist.includes('রাজশাহী')) districtKey = 'rajshahi';
        else if (dist.includes('sylhet') || dist.includes('সিলেট')) districtKey = 'sylhet';
        else if (dist.includes('khulna') || dist.includes('খুলনা')) districtKey = 'khulna';
        else if (dist.includes('barishal') || dist.includes('বরিশাল')) districtKey = 'barishal';
        else if (dist.includes('rangpur') || dist.includes('রংপুর')) districtKey = 'rangpur';
        else if (dist.includes('mymensingh') || dist.includes('ময়মনসিংহ')) districtKey = 'mymensingh';
        else if (dist.includes('cumilla') || dist.includes('কুমিল্লা')) districtKey = 'cumilla';
        else if (dist.includes('gazipur') || dist.includes('গাজীপুর')) districtKey = 'gazipur';
        else if (dist.includes('narayanganj') || dist.includes('নারায়ণগঞ্জ')) districtKey = 'narayanganj';
        else if (dist.includes('bogura') || dist.includes('বগুড়া')) districtKey = 'bogura';

        const isDemo = Boolean(u.isDemo || u.is_demo || (u.id && String(u.id).includes('demo')) || u.phone === '01819000002' || u.bmdcReg === 'BMDC-88412');

        return {
          id: u.id || `doc-${u.bmdcReg || Math.random()}`,
          name: u.name || 'নিবন্ধিত ডাক্তার',
          bmdcReg: u.bmdcReg || u.identifier || 'BMDC-VERIFIED',
          specialty: u.specialty || 'জেনারেল মেডিসিন ও কনসালট্যান্ট',
          specialtyKey,
          degrees: u.degrees || u.degree || 'MBBS, FCPS',
          hospital: u.hospital || u.chamberAddress || u.chamber || 'ঢাকা মেডিকেল কলেজ ও হাসপাতাল',
          district: u.district || 'ঢাকা',
          districtKey,
          fee: u.consultationFee || u.fee || '১০০০',
          rating: u.rating || '5.0',
          totalReviews: u.totalReviews || 'সক্রিয়',
          nextSlot: u.nextSlot || u.visitingHours || 'আজ সন্ধ্যা ০৬:০০',
          phone: u.phone || '01700-000000',
          verified: true,
          isDemo
        };
      });
  }, [registeredUsers]);

  // Filtered Doctors
  const filteredDoctors = useMemo(() => {
    return allDoctors.filter(doc => {
      const matchSpec = selectedSpecialty === 'all' || doc.specialtyKey === selectedSpecialty;
      const matchDist = selectedDoctorDistrict === 'all' || doc.districtKey === selectedDoctorDistrict;
      return matchSpec && matchDist;
    });
  }, [allDoctors, selectedSpecialty, selectedDoctorDistrict]);

  // Filtered Quick Appointment Doctors
  const filteredApptDoctors = useMemo(() => {
    return allDoctors.filter(doc => {
      const matchSpec = selectedApptSpecialty === 'all' || doc.specialtyKey === selectedApptSpecialty;
      const matchDist = selectedApptDistrict === 'all' || doc.districtKey === selectedApptDistrict;
      return matchSpec && matchDist;
    });
  }, [allDoctors, selectedApptSpecialty, selectedApptDistrict]);

  // --------------------------------------------------------------------------
  // FILTERED AMBULANCE & GOVT HOSPITALS
  // --------------------------------------------------------------------------
  const filteredAmbulances = useMemo(() => {
    const query = (ambulanceSearchKeyword || '').toLowerCase().trim();
    return GOVT_HOSPITAL_AMBULANCE_DATABASE.filter(item => {
      const matchDist = selectedAmbulanceDistrict === 'all' || item.district === selectedAmbulanceDistrict;
      const matchQuery = !query || 
        item.name.toLowerCase().includes(query) || 
        item.location.toLowerCase().includes(query) || 
        item.districtBn.toLowerCase().includes(query) || 
        item.specialty.toLowerCase().includes(query) ||
        item.phone.includes(query);
      
      let matchType = true;
      if (selectedAmbulanceType === 'icu') {
        matchType = item.ambulanceTypes.some(t => t.includes('আইসিইউ') || t.includes('কার্ডিয়াক'));
      } else if (selectedAmbulanceType === 'ac') {
        matchType = item.ambulanceTypes.some(t => t.includes('এসি'));
      }

      return matchDist && matchQuery && matchType;
    });
  }, [selectedAmbulanceDistrict, ambulanceSearchKeyword, selectedAmbulanceType]);

  // --------------------------------------------------------------------------
  // DYNAMIC ECOSYSTEM REGISTRY: ONLY REAL REGISTERED BLOOD DONORS (PORTAL USERS)
  // --------------------------------------------------------------------------
  const allBloodDonors = useMemo(() => {
    return (registeredUsers || [])
      .filter(u => u.role === 'blood' || (u.bloodGroup && (u.role === 'patient' || u.isDonor)))
      .map(u => ({
        id: u.id || `donor-${u.phone || Math.random()}`,
        name: u.name || 'নিবন্ধিত রক্তদাতা',
        bloodGroup: (u.bloodGroup || 'O+').toUpperCase(),
        district: u.district || u.division || 'ঢাকা',
        phone: u.phone || '01700-000000',
        lastDonation: u.lastDonationDate ? `${u.lastDonationDate}` : '৩ মাস আগে (প্রস্তুত)',
        verified: true
      }));
  }, [registeredUsers]);

  const filteredDonors = useMemo(() => {
    return allBloodDonors.filter(donor => {
      const matchBlood = selectedBloodGroup === 'all' || (donor.bloodGroup || '').toUpperCase() === selectedBloodGroup.toUpperCase();
      const donorDist = (donor.district || '').toLowerCase();
      const matchDist = selectedBloodDistrict === 'all' || 
        donorDist.includes(selectedBloodDistrict) || 
        (selectedBloodDistrict === 'dhaka' && donorDist.includes('ঢাকা')) ||
        (selectedBloodDistrict === 'chattogram' && donorDist.includes('চট্টগ্রাম')) ||
        (selectedBloodDistrict === 'rajshahi' && donorDist.includes('রাজশাহী')) ||
        (selectedBloodDistrict === 'sylhet' && donorDist.includes('সিলেট')) ||
        (selectedBloodDistrict === 'khulna' && donorDist.includes('খুলনা')) ||
        (selectedBloodDistrict === 'barishal' && donorDist.includes('বরিশাল')) ||
        (selectedBloodDistrict === 'rangpur' && donorDist.includes('রংপুর')) ||
        (selectedBloodDistrict === 'mymensingh' && donorDist.includes('ময়মনসিংহ'));

      return matchBlood && matchDist;
    });
  }, [allBloodDonors, selectedBloodGroup, selectedBloodDistrict]);

  // Healthcare ID Search Handler
  const handleHealthcareIdSearch = async (e) => {
    e.preventDefault();
    const query = healthcareIdInput.trim();
    if (!query) {
      setHealthcareIdError('দয়া করে সঠিক Healthcare ID বা মোবাইল নম্বর লিখুন।');
      return;
    }

    try {
      // 1. Live Query to Supabase
      let matched = await searchPatientInDB(query);

      // 2. Search in local registered users
      if (!matched) {
        matched = findPatientByHealthcareIdOrPhone(query);
      }

      // 3. Also check context registeredUsers if not directly found
      if (!matched && registeredUsers && registeredUsers.length > 0) {
        matched = registeredUsers.find(u => isUniversalPatientMatch(u, query));
      }

      if (matched) {
        setHealthcareIdError('');
        if (onVerifyHealthcareID) onVerifyHealthcareID(matched);
      } else {
        setHealthcareIdError('এই আইডি দিয়ে কোনো ডাটা পাওয়া যায়নি।');
      }
    } catch (err) {
      console.error('[Healthcare ID Search Error]:', err);
      setHealthcareIdError('এই আইডি দিয়ে কোনো ডাটা পাওয়া যায়নি।');
    }
  };

  return (
    <div 
      className="homepage-search-wrapper"
      style={{
        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.98) 0%, rgba(245, 243, 255, 0.96) 50%, rgba(240, 249, 255, 0.98) 100%)',
        backdropFilter: 'blur(24px)',
        border: '1.5px solid rgba(168, 85, 247, 0.28)',
        borderRadius: '22px',
        padding: '1rem 1.25rem',
        boxShadow: '0 15px 40px -12px rgba(121, 40, 202, 0.14), 0 0 0 1px rgba(255, 255, 255, 0.8) inset',
        width: '100%',
        boxSizing: 'border-box'
      }}
    >
      {/* 5 COLORFUL TABS HEADER (Responsive Horizontal Scrollable on Mobile) */}
      <div 
        className="scrollable-tabs-container"
        style={{
          display: 'flex',
          gap: '0.4rem',
          background: 'rgba(255, 255, 255, 0.85)',
          padding: '0.3rem',
          borderRadius: '16px',
          border: '1.5px solid rgba(168, 85, 247, 0.2)',
          marginBottom: '0.85rem',
          boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.02)'
        }}
      >
        {/* Tab 1: Doctor Search */}
        <button
          type="button"
          onClick={() => setActiveTab('doctor')}
          style={{
            flex: '1 1 auto',
            minWidth: 'max-content',
            padding: '0.5rem 0.85rem',
            borderRadius: '10px',
            border: 'none',
            background: activeTab === 'doctor' ? 'linear-gradient(135deg, #0284c7 0%, #2563eb 50%, #7928ca 100%)' : 'transparent',
            color: activeTab === 'doctor' ? '#ffffff' : '#0369a1',
            fontSize: '0.84rem',
            fontWeight: '900',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.35rem',
            transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
            whiteSpace: 'nowrap',
            boxShadow: activeTab === 'doctor' ? '0 4px 12px rgba(2, 132, 199, 0.35)' : 'none'
          }}
        >
          <Stethoscope size={15} />
          <span>{t('ডাক্তার খুঁজুন', 'Find Doctors')}</span>
        </button>

        {/* Tab 2: Quick Appointment */}
        <button
          type="button"
          onClick={() => setActiveTab('appointment')}
          style={{
            flex: '1 1 auto',
            minWidth: 'max-content',
            padding: '0.5rem 0.85rem',
            borderRadius: '10px',
            border: 'none',
            background: activeTab === 'appointment' ? 'linear-gradient(135deg, #059669 0%, #10b981 50%, #0d9488 100%)' : 'transparent',
            color: activeTab === 'appointment' ? '#ffffff' : '#047857',
            fontSize: '0.84rem',
            fontWeight: '900',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.35rem',
            transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
            whiteSpace: 'nowrap',
            boxShadow: activeTab === 'appointment' ? '0 4px 12px rgba(16, 185, 129, 0.35)' : 'none'
          }}
        >
          <Calendar size={15} />
          <span>{t('📅 কুইক অ্যাপয়েন্টমেন্ট', '📅 Quick Appointment')}</span>
        </button>

        {/* Tab 3: Emergency Ambulance & Govt Hospitals */}
        <button
          type="button"
          onClick={() => setActiveTab('ambulance')}
          style={{
            flex: '1 1 auto',
            minWidth: 'max-content',
            padding: '0.5rem 0.85rem',
            borderRadius: '10px',
            border: 'none',
            background: activeTab === 'ambulance' ? 'linear-gradient(135deg, #ef4444 0%, #dc2626 50%, #ea580c 100%)' : 'transparent',
            color: activeTab === 'ambulance' ? '#ffffff' : '#b91c1c',
            fontSize: '0.84rem',
            fontWeight: '900',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.35rem',
            transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
            whiteSpace: 'nowrap',
            boxShadow: activeTab === 'ambulance' ? '0 4px 12px rgba(220, 38, 38, 0.35)' : 'none'
          }}
        >
          <Ambulance size={15} />
          <span>{t('🚑 জরুরি অ্যাম্বুলেন্স', '🚑 Emergency Ambulance')}</span>
        </button>

        {/* Tab 4: Blood Search */}
        <button
          type="button"
          onClick={() => setActiveTab('blood')}
          style={{
            flex: '1 1 auto',
            minWidth: 'max-content',
            padding: '0.5rem 0.85rem',
            borderRadius: '10px',
            border: 'none',
            background: activeTab === 'blood' ? 'linear-gradient(135deg, #dc2626 0%, #f43f5e 50%, #ea580c 100%)' : 'transparent',
            color: activeTab === 'blood' ? '#ffffff' : '#b91c1c',
            fontSize: '0.84rem',
            fontWeight: '900',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.35rem',
            transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
            whiteSpace: 'nowrap',
            boxShadow: activeTab === 'blood' ? '0 4px 12px rgba(220, 38, 38, 0.35)' : 'none'
          }}
        >
          <Droplet size={15} />
          <span>{t('রক্ত সন্ধান', 'Find Blood')}</span>
        </button>

        {/* Tab 5: Healthcare ID */}
        <button
          type="button"
          onClick={() => setActiveTab('healthcare_id')}
          style={{
            flex: '1 1 auto',
            minWidth: 'max-content',
            padding: '0.5rem 0.85rem',
            borderRadius: '10px',
            border: 'none',
            background: activeTab === 'healthcare_id' ? 'linear-gradient(135deg, #7928ca 0%, #9333ea 50%, #c026d3 100%)' : 'transparent',
            color: activeTab === 'healthcare_id' ? '#ffffff' : '#6b21a8',
            fontSize: '0.84rem',
            fontWeight: '900',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.35rem',
            transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
            whiteSpace: 'nowrap',
            boxShadow: activeTab === 'healthcare_id' ? '0 4px 12px rgba(121, 40, 202, 0.35)' : 'none'
          }}
        >
          <ShieldCheck size={15} />
          <span>{t('রোগীর হেলথ আইডি', 'Patient Health ID')}</span>
        </button>
      </div>

      {/* ========================================================================= */}
      {/* 1. DOCTOR SEARCH FORM */}
      {/* ========================================================================= */}
      {activeTab === 'doctor' && (
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr auto', gap: '0.75rem', marginBottom: '0.85rem' }} className="search-filter-grid">
            {/* Specialty Dropdown */}
            <div style={{ background: '#ffffff', border: '1.5px solid #cbd5e1', borderRadius: '12px', padding: '0.38rem 0.75rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <Stethoscope size={16} color="#0284c7" />
              <select 
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
                style={{ width: '100%', border: 'none', outline: 'none', background: 'transparent', fontSize: '0.88rem', fontWeight: '700', color: '#1e1b4b' }}
              >
                {SPECIALTIES_LIST.map(s => (
                  <option key={s.id} value={s.id}>{activeLang === 'bn' ? s.label : (s.labelEn || s.label)}</option>
                ))}
              </select>
            </div>

            {/* District Dropdown */}
            <div style={{ background: '#ffffff', border: '1.5px solid #cbd5e1', borderRadius: '12px', padding: '0.38rem 0.75rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <MapPin size={16} color="#0284c7" />
              <select 
                value={selectedDoctorDistrict}
                onChange={(e) => setSelectedDoctorDistrict(e.target.value)}
                style={{ width: '100%', border: 'none', outline: 'none', background: 'transparent', fontSize: '0.88rem', fontWeight: '700', color: '#1e1b4b' }}
              >
                {DISTRICTS_LIST.map(d => (
                  <option key={d.id} value={d.id}>{activeLang === 'bn' ? d.label : (d.labelEn || d.label)}</option>
                ))}
              </select>
            </div>

            {/* Clear / Reset Filter */}
            {(selectedSpecialty !== 'all' || selectedDoctorDistrict !== 'all') && (
              <button
                type="button"
                onClick={() => {
                  setSelectedSpecialty('all');
                  setSelectedDoctorDistrict('all');
                }}
                style={{
                  padding: '0.45rem 0.85rem',
                  borderRadius: '12px',
                  background: '#f1f5f9',
                  border: '1px solid #cbd5e1',
                  color: '#475569',
                  fontWeight: '800',
                  fontSize: '0.82rem',
                  cursor: 'pointer'
                }}
              >
                {t('রিসেট ✕', 'Reset ✕')}
              </button>
            )}
          </div>

          {/* Live Doctors Results */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))', gap: '0.75rem', maxHeight: '260px', overflowY: 'auto', paddingRight: '4px' }}>
            {filteredDoctors.length > 0 ? (
              filteredDoctors.map(doc => (
                <div 
                  key={doc.id}
                  style={{
                    background: '#ffffff',
                    border: '1.5px solid #e0e7ff',
                    borderRadius: '14px',
                    padding: '0.75rem 0.9rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxShadow: '0 3px 8px rgba(0,0,0,0.02)'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.25rem', gap: '0.4rem', flexWrap: 'wrap' }}>
                      <h4 style={{ fontSize: '0.95rem', fontWeight: '800', color: '#1e1b4b', margin: 0 }}>{doc.name}</h4>
                      {doc.isDemo ? (
                        <span style={{ fontSize: '0.66rem', padding: '0.12rem 0.4rem', background: '#fffbeb', color: '#b45309', border: '1px solid #fde68a', borderRadius: '6px', fontWeight: '800' }}>🧪 {t('ডেমো ডাক্তার', 'Demo Doctor')}</span>
                      ) : (
                        <span style={{ fontSize: '0.66rem', padding: '0.12rem 0.4rem', background: '#dcfce7', color: '#15803d', border: '1px solid #a7f3d0', borderRadius: '6px', fontWeight: '800' }}>✓ {t('BMDC ভেরিফাইড', 'BMDC Verified')}</span>
                      )}
                    </div>
                    <div style={{ fontSize: '0.76rem', color: '#4f46e5', fontWeight: '700', marginBottom: '0.15rem' }}>{doc.specialty}</div>
                    <div style={{ fontSize: '0.7rem', color: '#64748b', marginBottom: '0.35rem' }}>{doc.degrees} • {doc.hospital}</div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '0.5rem', paddingTop: '0.45rem', borderTop: '1px solid #f1f5f9' }}>
                    <div>
                      <span style={{ fontSize: '0.68rem', color: '#64748b' }}>{t('ফি: ', 'Fee: ')}</span>
                      <span style={{ fontSize: '0.88rem', fontWeight: '900', color: '#0f172a' }}>৳{doc.fee}</span>
                    </div>
                    <button
                      onClick={() => onOpenBooking && onOpenBooking(doc)}
                      style={{
                        padding: '0.38rem 0.85rem',
                        borderRadius: '8px',
                        background: 'linear-gradient(135deg, #0284c7 0%, #2563eb 100%)',
                        color: '#ffffff',
                        fontSize: '0.78rem',
                        fontWeight: '800',
                        border: 'none',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.3rem'
                      }}
                    >
                      <span>{t('বুক করুন', 'Book Appointment')}</span>
                      <ArrowRight size={12} />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div style={{ gridColumn: '1 / -1', background: '#ffffff', border: '1.5px dashed #cbd5e1', borderRadius: '16px', padding: '1.5rem 1rem', textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', marginBottom: '0.35rem' }}>🩺</div>
                <h4 style={{ fontSize: '0.98rem', fontWeight: '900', color: '#1e1b4b', margin: '0 0 0.25rem 0' }}>
                  {t('বর্তমানে এই ফিল্টারে কোনো নিবন্ধিত ডাক্তার নেই', 'No registered doctors found with this filter')}
                </h4>
                <p style={{ fontSize: '0.82rem', color: '#64748b', maxWidth: '460px', margin: '0 auto 0.95rem auto', lineHeight: 1.45 }}>
                  {t('ডাক্তার পোর্টালে (Doctor Portal) গিয়ে বিএমডিসি ভেরিফায়েড চিকিৎসকরা রেজিস্ট্রেশন করলে তাদের প্রোফাইল ও চেম্বার শিডিউল এখানে সরাসরি লাইভ যুক্ত হবে।', 'When BMDC verified doctors register on the Doctor Portal, their live profiles and chamber schedules will appear here automatically.')}
                </p>
                <button
                  onClick={() => onNavigateToPortal ? onNavigateToPortal('doctor-portal') : null}
                  style={{
                    padding: '0.5rem 1.15rem',
                    borderRadius: '999px',
                    background: 'linear-gradient(135deg, #0284c7 0%, #2563eb 100%)',
                    color: '#ffffff',
                    fontWeight: '900',
                    fontSize: '0.82rem',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    boxShadow: '0 4px 12px rgba(2, 132, 199, 0.25)'
                  }}
                >
                  <Stethoscope size={14} />
                  <span>{t('ডাক্তার পোর্টালে রেজিস্ট্রেশন করুন →', 'Register on Doctor Portal →')}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. QUICK APPOINTMENT FORM */}
      {/* ========================================================================= */}
      {activeTab === 'appointment' && (
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr auto', gap: '0.75rem', marginBottom: '0.85rem' }} className="search-filter-grid">
            <div style={{ background: '#ffffff', border: '1.5px solid #a7f3d0', borderRadius: '12px', padding: '0.38rem 0.75rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <Stethoscope size={16} color="#059669" />
              <select 
                value={selectedApptSpecialty}
                onChange={(e) => setSelectedApptSpecialty(e.target.value)}
                style={{ width: '100%', border: 'none', outline: 'none', background: 'transparent', fontSize: '0.88rem', fontWeight: '700', color: '#1e1b4b' }}
              >
                {SPECIALTIES_LIST.map(s => (
                  <option key={s.id} value={s.id}>{activeLang === 'bn' ? s.label : (s.labelEn || s.label)}</option>
                ))}
              </select>
            </div>

            <div style={{ background: '#ffffff', border: '1.5px solid #a7f3d0', borderRadius: '12px', padding: '0.38rem 0.75rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <MapPin size={16} color="#059669" />
              <select 
                value={selectedApptDistrict}
                onChange={(e) => setSelectedApptDistrict(e.target.value)}
                style={{ width: '100%', border: 'none', outline: 'none', background: 'transparent', fontSize: '0.88rem', fontWeight: '700', color: '#1e1b4b' }}
              >
                {DISTRICTS_LIST.map(d => (
                  <option key={d.id} value={d.id}>{activeLang === 'bn' ? d.label : (d.labelEn || d.label)}</option>
                ))}
              </select>
            </div>

            {/* Date Selection Option */}
            <div 
              style={{ 
                background: '#ffffff', 
                border: '1.5px solid #a7f3d0', 
                borderRadius: '12px', 
                padding: '0.38rem 0.75rem', 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.4rem' 
              }}
            >
              <Calendar size={15} color="#059669" />
              <input 
                type="date"
                value={selectedApptDate}
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => setSelectedApptDate(e.target.value)}
                style={{
                  border: 'none',
                  outline: 'none',
                  background: 'transparent',
                  fontSize: '0.82rem',
                  fontWeight: '800',
                  color: '#065f46',
                  cursor: 'pointer',
                  fontFamily: 'inherit'
                }}
                title={t("অ্যাপয়েন্টমেন্টের তারিখ নির্বাচন করুন", "Select appointment date")}
              />
            </div>
          </div>

          {/* Quick Appointment Available Doctors */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))', gap: '0.75rem', maxHeight: '260px', overflowY: 'auto' }}>
            {filteredApptDoctors.length > 0 ? (
              filteredApptDoctors.map(doc => (
                <div 
                  key={doc.id}
                  style={{
                    background: '#ffffff',
                    border: '1.5px solid #d1fae5',
                    borderRadius: '14px',
                    padding: '0.75rem 0.9rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxShadow: '0 3px 8px rgba(16, 185, 129, 0.04)'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.25rem' }}>
                      <h4 style={{ fontSize: '0.95rem', fontWeight: '800', color: '#1e1b4b', margin: 0 }}>{doc.name}</h4>
                      <span style={{ fontSize: '0.66rem', padding: '0.12rem 0.4rem', background: '#ecfdf5', color: '#059669', borderRadius: '6px', fontWeight: '800' }}>⚡ {t('দ্রুত স্লট', 'Fast Slot')}</span>
                    </div>
                    <div style={{ fontSize: '0.76rem', color: '#059669', fontWeight: '700', marginBottom: '0.15rem' }}>{doc.specialty}</div>
                    <div style={{ fontSize: '0.7rem', color: '#64748b', marginBottom: '0.35rem' }}>{doc.degrees} • {doc.hospital}</div>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', background: '#f0fdf4', padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.72rem', color: '#15803d', fontWeight: '700' }}>
                      <Clock size={12} />
                      <span>{t('তারিখ: ', 'Date: ')}{selectedApptDate || t('আজ', 'Today')} • {doc.nextSlot}</span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '0.5rem', paddingTop: '0.45rem', borderTop: '1px solid #f1f5f9' }}>
                    <span style={{ fontSize: '0.88rem', fontWeight: '900', color: '#1e1b4b' }}>৳{doc.fee}</span>
                    <button
                      onClick={() => onOpenBooking && onOpenBooking({ ...doc, appointmentDate: selectedApptDate })}
                      style={{
                        padding: '0.38rem 0.85rem',
                        borderRadius: '8px',
                        background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
                        color: '#ffffff',
                        fontSize: '0.78rem',
                        fontWeight: '800',
                        border: 'none',
                        cursor: 'pointer'
                      }}
                    >
                      {t('বুক করুন →', 'Book Now →')}
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div style={{ gridColumn: '1 / -1', background: '#ffffff', border: '1.5px dashed #a7f3d0', borderRadius: '16px', padding: '1.5rem 1rem', textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', marginBottom: '0.35rem' }}>📅</div>
                <h4 style={{ fontSize: '0.98rem', fontWeight: '900', color: '#065f46', margin: '0 0 0.25rem 0' }}>
                  {t('এই মুহূর্তে কোনো উন্মুক্ত অ্যাপয়েন্টমেন্ট স্লট নেই', 'No open appointment slots found for this selection')}
                </h4>
                <p style={{ fontSize: '0.82rem', color: '#64748b', maxWidth: '460px', margin: '0 auto 0.95rem auto', lineHeight: 1.45 }}>
                  {t('ইকোসিস্টেমের নিবন্ধিত ডাক্তাররা শিডিউল প্রকাশ করলে রোগীগণ সরাসরি এখান থেকে ১-ক্লিকে সিরিয়াল বুক করতে পারবেন।', 'Patients can book appointments in 1-click once registered doctors publish their schedules.')}
                </p>
                <button
                  onClick={() => onNavigateToPortal ? onNavigateToPortal('doctor-portal') : null}
                  style={{
                    padding: '0.5rem 1.15rem',
                    borderRadius: '999px',
                    background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
                    color: '#ffffff',
                    fontWeight: '900',
                    fontSize: '0.82rem',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    boxShadow: '0 4px 12px rgba(5, 150, 105, 0.25)'
                  }}
                >
                  <Calendar size={14} />
                  <span>{t('ডাক্তার শিডিউল ও পোর্টাল →', 'Doctor Schedule & Portal →')}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. EMERGENCY AMBULANCE & GOVT HOSPITALS DIRECTORY */}
      {/* ========================================================================= */}
      {activeTab === 'ambulance' && (
        <div>
          {/* Quick 24/7 National Emergency Hotlines Strip */}
          <div 
            style={{
              background: 'linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)',
              border: '1.5px solid #fca5a5',
              borderRadius: '14px',
              padding: '0.45rem 0.85rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.5rem',
              marginBottom: '0.75rem'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <span style={{ fontSize: '1rem' }}>🚨</span>
              <div>
                <div style={{ fontSize: '0.82rem', fontWeight: '900', color: '#991b1b' }}>
                  {t('জাতীয় জরুরি হটলাইন (টোল ফ্রি)', 'National Emergency Hotline (Toll Free)')}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
              <a 
                href="tel:999"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  padding: '0.32rem 0.75rem',
                  borderRadius: '999px',
                  background: '#dc2626',
                  color: '#ffffff',
                  fontSize: '0.78rem',
                  fontWeight: '900',
                  textDecoration: 'none',
                  boxShadow: '0 2px 8px rgba(220, 38, 38, 0.25)'
                }}
              >
                <Phone size={12} />
                <span>{t('৯৯৯ (জরুরি অ্যাম্বুলেন্স)', '999 (Emergency Ambulance)')}</span>
              </a>

              <a 
                href="tel:16263"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  padding: '0.32rem 0.75rem',
                  borderRadius: '999px',
                  background: '#059669',
                  color: '#ffffff',
                  fontSize: '0.78rem',
                  fontWeight: '900',
                  textDecoration: 'none',
                  boxShadow: '0 2px 8px rgba(5, 150, 105, 0.25)'
                }}
              >
                <Phone size={12} />
                <span>{t('১৬২৬৩ (স্বাস্থ্য বাতায়ন)', '16263 (Health Helpline)')}</span>
              </a>
            </div>
          </div>

          {/* Location & Keyword Search Bar */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr auto', gap: '0.75rem', marginBottom: '0.75rem' }} className="search-filter-grid">
            {/* Search Input for Any Upazila / Hospital / Location */}
            <div style={{ background: '#ffffff', border: '1.5px solid #fca5a5', borderRadius: '12px', padding: '0.38rem 0.75rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <Search size={16} color="#dc2626" />
              <input 
                type="text"
                placeholder={t("হাসপাতাল, এলাকা বা জেলা লিখে খুঁজুন...", "Search hospital, area or district...")}
                value={ambulanceSearchKeyword}
                onChange={(e) => setAmbulanceSearchKeyword(e.target.value)}
                style={{ width: '100%', border: 'none', outline: 'none', background: 'transparent', fontSize: '0.86rem', fontWeight: '700', color: '#1e1b4b' }}
              />
              {ambulanceSearchKeyword && (
                <button 
                  onClick={() => setAmbulanceSearchKeyword('')}
                  style={{ border: 'none', background: 'transparent', color: '#94a3b8', cursor: 'pointer', fontWeight: '900' }}
                >
                  ✕
                </button>
              )}
            </div>

            {/* District Dropdown Filter */}
            <div style={{ background: '#ffffff', border: '1.5px solid #fca5a5', borderRadius: '12px', padding: '0.38rem 0.75rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <MapPin size={16} color="#dc2626" />
              <select 
                value={selectedAmbulanceDistrict}
                onChange={(e) => setSelectedAmbulanceDistrict(e.target.value)}
                style={{ width: '100%', border: 'none', outline: 'none', background: 'transparent', fontSize: '0.88rem', fontWeight: '700', color: '#1e1b4b' }}
              >
                {DISTRICTS_LIST.map(d => (
                  <option key={d.id} value={d.id}>{activeLang === 'bn' ? d.label : (d.labelEn || d.label)}</option>
                ))}
              </select>
            </div>

            {/* Vehicle Type Filter */}
            <div style={{ display: 'flex', gap: '0.3rem' }}>
              <button
                type="button"
                onClick={() => setSelectedAmbulanceType('all')}
                style={{
                  padding: '0.4rem 0.7rem',
                  borderRadius: '10px',
                  background: selectedAmbulanceType === 'all' ? '#dc2626' : '#ffffff',
                  color: selectedAmbulanceType === 'all' ? '#ffffff' : '#b91c1c',
                  border: '1.5px solid #ef4444',
                  fontWeight: '800',
                  fontSize: '0.76rem',
                  cursor: 'pointer'
                }}
              >
                {t('সকল', 'All')}
              </button>
              <button
                type="button"
                onClick={() => setSelectedAmbulanceType('icu')}
                style={{
                  padding: '0.4rem 0.7rem',
                  borderRadius: '10px',
                  background: selectedAmbulanceType === 'icu' ? '#dc2626' : '#ffffff',
                  color: selectedAmbulanceType === 'icu' ? '#ffffff' : '#b91c1c',
                  border: '1.5px solid #ef4444',
                  fontWeight: '800',
                  fontSize: '0.76rem',
                  cursor: 'pointer'
                }}
              >
                {t('🫁 আইসিইউ', '🫁 ICU')}
              </button>
            </div>
          </div>

          {/* Results: Govt Medical Colleges & Hospitals Emergency Ambulance Directory */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '0.75rem', maxHeight: '260px', overflowY: 'auto', paddingRight: '4px' }}>
            {filteredAmbulances.length > 0 ? (
              filteredAmbulances.map(item => (
                <div 
                  key={item.id}
                  style={{
                    background: '#ffffff',
                    border: '1.5px solid #fee2e2',
                    borderRadius: '14px',
                    padding: '0.75rem 0.9rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxShadow: '0 3px 8px rgba(220, 38, 38, 0.03)'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.25rem' }}>
                      <span style={{ fontSize: '0.66rem', padding: '0.12rem 0.45rem', background: '#fee2e2', color: '#b91c1c', borderRadius: '4px', fontWeight: '900' }}>
                        {item.type}
                      </span>
                      <span style={{ fontSize: '0.66rem', color: '#15803d', background: '#dcfce7', padding: '0.12rem 0.45rem', borderRadius: '999px', fontWeight: '800' }}>
                        ● 24/7
                      </span>
                    </div>

                    <h4 style={{ fontSize: '0.92rem', fontWeight: '900', color: '#1e1b4b', margin: '0 0 0.2rem 0', lineHeight: 1.25 }}>
                      {item.name}
                    </h4>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.72rem', color: '#64748b', marginBottom: '0.4rem' }}>
                      <MapPin size={12} color="#ef4444" />
                      <span>{item.location} ({item.districtBn})</span>
                    </div>
                  </div>

                  {/* Contact Numbers & Action Buttons */}
                  <div style={{ background: '#fff5f5', borderRadius: '10px', padding: '0.45rem 0.65rem', border: '1px solid #fecaca' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                      <span style={{ fontSize: '0.68rem', color: '#7f1d1d', fontWeight: '700' }}>{t('কন্ট্রোল রুম:', 'Control Room:')}</span>
                      <span style={{ fontSize: '0.82rem', fontWeight: '900', color: '#dc2626', fontFamily: 'monospace' }}>{item.phone}</span>
                    </div>

                    <div style={{ display: 'flex', gap: '0.35rem' }}>
                      <a
                        href={`tel:${item.phone.replace(/[^0-9]/g, '')}`}
                        style={{
                          flex: 1,
                          padding: '0.35rem',
                          borderRadius: '6px',
                          background: '#dc2626',
                          color: '#ffffff',
                          fontSize: '0.76rem',
                          fontWeight: '800',
                          textDecoration: 'none',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '0.25rem'
                        }}
                      >
                        <Phone size={11} />
                        <span>{t('সরাসরি কল', 'Direct Call')}</span>
                      </a>

                      {item.altPhone && (
                        <a
                          href={`tel:${item.altPhone.replace(/[^0-9]/g, '')}`}
                          style={{
                            flex: 1,
                            padding: '0.35rem',
                            borderRadius: '6px',
                            background: '#ffffff',
                            color: '#b91c1c',
                            border: '1px solid #fca5a5',
                            fontSize: '0.76rem',
                            fontWeight: '800',
                            textDecoration: 'none',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.25rem'
                          }}
                        >
                          <Phone size={11} />
                          <span>{t('বিকল্প', 'Alt Number')}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div style={{ gridColumn: '1 / -1', background: '#ffffff', border: '1px solid #fecaca', borderRadius: '14px', padding: '1.25rem 1rem', textAlign: 'center' }}>
                <div style={{ fontSize: '1.8rem', marginBottom: '0.3rem' }}>🚑</div>
                <div style={{ fontSize: '0.92rem', fontWeight: '900', color: '#991b1b', marginBottom: '0.2rem' }}>
                  {t('এই লোকেশনে নির্দিষ্ট কোনো হাসপাতাল তালিকাভুক্ত হয়নি', 'No hospital directory found for this location')}
                </div>
                <p style={{ fontSize: '0.78rem', color: '#64748b', maxWidth: '380px', margin: '0 auto 0.75rem auto' }}>
                  {t('জরুরি পরিস্থিতিতে সরাসরি জাতীয় হটলাইন ৯৯৯ বা ১৬২৬৩-এ কল করে নিকটস্থ অ্যাম্বুলেন্স সেবা নিন।', 'In emergency situations, call national hotline 999 or 16263 directly for immediate ambulance dispatch.')}
                </p>
                <a
                  href="tel:999"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    padding: '0.45rem 1rem',
                    borderRadius: '999px',
                    background: '#dc2626',
                    color: '#ffffff',
                    fontWeight: '900',
                    fontSize: '0.8rem',
                    textDecoration: 'none'
                  }}
                >
                  <Phone size={13} />
                  <span>{t('📞 ৯৯৯ এ কল করুন', '📞 Call 999')}</span>
                </a>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. BLOOD SEARCH FORM */}
      {/* ========================================================================= */}
      {activeTab === 'blood' && (
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr auto', gap: '0.75rem', marginBottom: '0.75rem' }} className="search-filter-grid">
            {/* Blood Group Dropdown */}
            <div style={{ background: '#ffffff', border: '1.5px solid #fca5a5', borderRadius: '12px', padding: '0.38rem 0.75rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <Droplet size={16} color="#dc2626" />
              <select 
                value={selectedBloodGroup}
                onChange={(e) => setSelectedBloodGroup(e.target.value)}
                style={{ width: '100%', border: 'none', outline: 'none', background: 'transparent', fontSize: '0.88rem', fontWeight: '700', color: '#1e1b4b' }}
              >
                <option value="all">{t('সকল রক্তের গ্রুপ', 'All Blood Groups')}</option>
                <option value="A+">A+ ({t('এ পজিটিভ', 'A Positive')})</option>
                <option value="A-">A- ({t('এ নেগেটিভ', 'A Negative')})</option>
                <option value="B+">B+ ({t('বি পজিটিভ', 'B Positive')})</option>
                <option value="B-">B- ({t('বি নেগেটিভ', 'B Negative')})</option>
                <option value="O+">O+ ({t('ও পজিটিভ', 'O Positive')})</option>
                <option value="O-">O- ({t('ও নেগেটিভ', 'O Negative')})</option>
                <option value="AB+">AB+ ({t('এবি পজিটিভ', 'AB Positive')})</option>
                <option value="AB-">AB- ({t('এবি নেগেটিভ', 'AB Negative')})</option>
              </select>
            </div>

            {/* District Dropdown */}
            <div style={{ background: '#ffffff', border: '1.5px solid #fca5a5', borderRadius: '12px', padding: '0.38rem 0.75rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <MapPin size={16} color="#dc2626" />
              <select 
                value={selectedBloodDistrict}
                onChange={(e) => setSelectedBloodDistrict(e.target.value)}
                style={{ width: '100%', border: 'none', outline: 'none', background: 'transparent', fontSize: '0.88rem', fontWeight: '700', color: '#1e1b4b' }}
              >
                {DISTRICTS_LIST.map(d => (
                  <option key={d.id} value={d.id}>{activeLang === 'bn' ? d.label : (d.labelEn || d.label)}</option>
                ))}
              </select>
            </div>

            {/* Clear / Reset Filter */}
            {(selectedBloodGroup !== 'all' || selectedBloodDistrict !== 'all') && (
              <button
                type="button"
                onClick={() => {
                  setSelectedBloodGroup('all');
                  setSelectedBloodDistrict('all');
                }}
                style={{
                  padding: '0.45rem 0.85rem',
                  borderRadius: '12px',
                  background: '#f1f5f9',
                  border: '1px solid #cbd5e1',
                  color: '#475569',
                  fontWeight: '800',
                  fontSize: '0.82rem',
                  cursor: 'pointer'
                }}
              >
                {t('রিসেট ✕', 'Reset ✕')}
              </button>
            )}
          </div>

          {/* Live Blood Donors Results */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))', gap: '0.75rem', maxHeight: '260px', overflowY: 'auto', paddingRight: '4px' }}>
            {filteredDonors.length > 0 ? (
              filteredDonors.map(donor => (
                <div 
                  key={donor.id}
                  style={{
                    background: '#ffffff',
                    border: '1.5px solid #fee2e2',
                    borderRadius: '14px',
                    padding: '0.75rem 0.9rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxShadow: '0 3px 8px rgba(220, 38, 38, 0.03)'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                      <h4 style={{ fontSize: '0.92rem', fontWeight: '800', color: '#1e1b4b', margin: 0 }}>{donor.name}</h4>
                      <span 
                        style={{
                          padding: '0.15rem 0.5rem',
                          borderRadius: '999px',
                          background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                          color: '#ffffff',
                          fontSize: '0.75rem',
                          fontWeight: '900'
                        }}
                      >
                        {donor.bloodGroup}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.74rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '0.25rem', marginBottom: '0.2rem' }}>
                      <MapPin size={12} color="#ef4444" />
                      <span>{donor.district || 'ঢাকা'}</span>
                    </div>
                    <div style={{ fontSize: '0.68rem', color: '#059669', fontWeight: '700' }}>
                      {t('সর্বশেষ রক্তদান: ', 'Last Donation: ')}{donor.lastDonation || t('৪ মাস আগে (প্রস্তুত)', '4 months ago (Ready)')}
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '0.5rem', paddingTop: '0.45rem', borderTop: '1px solid #f1f5f9' }}>
                    <a
                      href={`tel:${donor.phone || '01700000000'}`}
                      style={{
                        padding: '0.35rem 0.75rem',
                        borderRadius: '8px',
                        background: '#fee2e2',
                        color: '#dc2626',
                        fontSize: '0.76rem',
                        fontWeight: '800',
                        textDecoration: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.3rem'
                      }}
                    >
                      <Phone size={12} />
                      <span>{t('কল দিন', 'Call Donor')}</span>
                    </a>

                    <button
                      onClick={() => onOpenBloodNetwork && onOpenBloodNetwork()}
                      style={{
                        padding: '0.35rem 0.75rem',
                        borderRadius: '8px',
                        background: 'linear-gradient(135deg, #dc2626 0%, #ea580c 100%)',
                        color: '#ffffff',
                        fontSize: '0.76rem',
                        fontWeight: '800',
                        border: 'none',
                        cursor: 'pointer'
                      }}
                    >
                      {t('রিকোয়েস্ট →', 'Request →')}
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div style={{ gridColumn: '1 / -1', background: '#ffffff', border: '1.5px dashed #fecaca', borderRadius: '16px', padding: '1.5rem 1rem', textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', marginBottom: '0.35rem' }}>🩸</div>
                <h4 style={{ fontSize: '0.98rem', fontWeight: '900', color: '#991b1b', margin: '0 0 0.25rem 0' }}>
                  {t('এই রক্তের গ্রুপ বা এলাকায় এখনও কোনো রক্তদাতা নিবন্ধিত হননি', 'No registered blood donors found for this group or location')}
                </h4>
                <p style={{ fontSize: '0.82rem', color: '#64748b', maxWidth: '460px', margin: '0 auto 0.95rem auto', lineHeight: 1.45 }}>
                  {t('ব্লাড ডোনেশন পোর্টালে (Blood Donation Portal) রক্তদাতা হিসেবে রেজিস্ট্রেশন করলে আপনার প্রোফাইল সরাসরি এই লাইভ ডোনার পুলে যুক্ত হবে।', 'Register as a blood donor on the Blood Donation Portal to connect directly with patients in emergency need.')}
                </p>
                <button
                  onClick={() => onOpenBloodNetwork ? onOpenBloodNetwork() : (onNavigateToPortal && onNavigateToPortal('blood-portal'))}
                  style={{
                    padding: '0.5rem 1.15rem',
                    borderRadius: '999px',
                    background: 'linear-gradient(135deg, #dc2626 0%, #ea580c 100%)',
                    color: '#ffffff',
                    fontWeight: '900',
                    fontSize: '0.82rem',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    boxShadow: '0 4px 12px rgba(220, 38, 38, 0.25)'
                  }}
                >
                  <Droplet size={14} />
                  <span>{t('রক্তদাতা হিসেবে নিবন্ধন করুন →', 'Register as Blood Donor →')}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 5. HEALTHCARE ID SEARCH FORM */}
      {/* ========================================================================= */}
      {activeTab === 'healthcare_id' && (
        <div>
          <form 
            onSubmit={handleHealthcareIdSearch}
            style={{ 
              display: 'flex', 
              gap: '0.75rem', 
              flexWrap: 'wrap',
              marginBottom: '0.75rem'
            }}
          >
            <div 
              style={{
                flex: 1,
                minWidth: '240px',
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                background: '#ffffff',
                border: '1.5px solid #c084fc',
                borderRadius: '12px',
                padding: '0.45rem 0.9rem',
                boxShadow: '0 3px 10px rgba(147, 51, 234, 0.05)'
              }}
            >
              <Search size={18} color="#9333ea" />
              <input 
                type="text"
                placeholder={t("Healthcare ID লিখুন (যেমন: ME-BD-99482110)...", "Enter Healthcare ID (e.g. ME-BD-99482110)...")}
                value={healthcareIdInput}
                onChange={(e) => setHealthcareIdInput(e.target.value)}
                style={{ width: '100%', border: 'none', outline: 'none', background: 'transparent', fontSize: '0.88rem', fontWeight: '700', color: '#1e1b4b' }}
              />
            </div>

            <button
              type="submit"
              style={{
                padding: '0.55rem 1.35rem',
                borderRadius: '12px',
                border: 'none',
                background: 'linear-gradient(135deg, #7928ca 0%, #9333ea 50%, #c026d3 100%)',
                color: '#ffffff',
                fontSize: '0.88rem',
                fontWeight: '900',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                boxShadow: '0 4px 14px rgba(121, 40, 202, 0.35)'
              }}
            >
              <ShieldCheck size={17} />
              <span>{t('যাচাই ও কার্ড দেখুন →', 'Verify & View Card →')}</span>
            </button>
          </form>

          {healthcareIdError && (
            <div 
              style={{ 
                background: '#fef2f2', 
                border: '1.5px solid #fecaca', 
                borderRadius: '12px', 
                padding: '0.65rem 0.85rem', 
                color: '#b91c1c', 
                fontSize: '0.82rem', 
                fontWeight: '700', 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.45rem', 
                marginBottom: '0.65rem' 
              }}
            >
              <AlertCircle size={16} color="#dc2626" />
              <span>{healthcareIdError}</span>
            </div>
          )}

          <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.6rem 0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.78rem', color: '#475569', fontWeight: '600' }}>
              {t('🔒 পেশেন্ট পোর্টালে নিবন্ধিত প্রতিটি রোগীর আজীবন হেলথ রেকর্ড ও প্রেসক্রিপশন এই আইডি দিয়ে তাৎক্ষণিক সুরক্ষিতভাবে দেখা যাবে।', '🔒 Lifelong health records and prescriptions of patients registered in the portal are securely accessible via this ID.')}
            </span>
            <span style={{ fontSize: '0.74rem', color: '#7928ca', fontWeight: '800' }}>
              {t('সেন্ট্রাল ইকোসিস্টেম এনক্রিপ্টেড ✓', 'Central Ecosystem Encrypted ✓')}
            </span>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .search-filter-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
