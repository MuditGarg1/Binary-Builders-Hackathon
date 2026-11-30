export const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Delhi (NCT)',
  'Jammu and Kashmir',
  'Chandigarh',
  'Puducherry',
];

export const INITIAL_APPLICATION_STATE = {
  fullName: '',
  dateOfBirth: '',
  mobile: '',
  email: '',
  panNumber: '',
  aadhaarNumber: '',
  address: {
    street: '',
    city: '',
    state: '',
    postalCode: '',
  },
  documents: {
    panCard: null,
    aadhaarCard: null,
  },
};

export const QUICK_DEMO_APPLICANTS = [
  {
    label: 'MOCK-001: Amit Kumar Sharma (Valid Match)',
    data: {
      fullName: 'Amit Kumar Sharma',
      dateOfBirth: '1975-01-01',
      mobile: '9876543210',
      email: 'amit.sharma@example.test',
      panNumber: 'ABCDE1001A',
      aadhaarNumber: '000000000001',
      address: {
        street: '101, Demo Colony',
        city: 'Kurukshetra',
        state: 'Haryana',
        postalCode: '136118',
      },
    },
  },
  {
    label: 'MOCK-002: Priya S. Nair (Valid Match)',
    data: {
      fullName: 'Priya S. Nair',
      dateOfBirth: '1976-02-02',
      mobile: '9822334455',
      email: 'priya.nair@example.test',
      panNumber: 'BCDEF1002B',
      aadhaarNumber: '000000000002',
      address: {
        street: '102, MG Road',
        city: 'Thiruvananthapuram',
        state: 'Kerala',
        postalCode: '695001',
      },
    },
  },
  {
    label: 'MOCK-003: Rajesh Balasubramanian (Valid Match)',
    data: {
      fullName: 'Rajesh Balasubramanian',
      dateOfBirth: '1977-03-03',
      mobile: '9840112233',
      email: 'rajesh.b@example.test',
      panNumber: 'CDEFG1003C',
      aadhaarNumber: '000000000003',
      address: {
        street: '103, Anna Salai',
        city: 'Chennai',
        state: 'Tamil Nadu',
        postalCode: '600001',
      },
    },
  },
  {
    label: 'Test Discrepancy: Name Mismatch Scenario',
    data: {
      fullName: 'Aarav Vikramaditya Rathore', // mismatched name
      dateOfBirth: '1975-01-01',
      mobile: '9876543210',
      email: 'aarav.test@example.test',
      panNumber: 'ABCDE1001A', // registered to Amit Kumar Sharma
      aadhaarNumber: '000000000001',
      address: {
        street: '101, Demo Colony',
        city: 'Kurukshetra',
        state: 'Haryana',
        postalCode: '136118',
      },
    },
  },
  {
    label: '🚨 Test Fraud Detection: Fake / Tampered Aadhaar (Drops Score to 24%)',
    isFakeAadhaarDemo: true,
    data: {
      fullName: 'Amit Kumar Sharma',
      dateOfBirth: '1975-01-01',
      mobile: '9876543210',
      email: 'amit.sharma@example.test',
      panNumber: 'ABCDE1001A',
      aadhaarNumber: '000000000000', // Dummy all zeros
      address: {
        street: '101, Demo Colony',
        city: 'Kurukshetra',
        state: 'Haryana',
        postalCode: '136118',
      },
    },
  },
];
