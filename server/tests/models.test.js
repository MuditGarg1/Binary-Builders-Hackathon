const { MockIdentity, PanRegistry, AadhaarRegistry } = require('../src/models');

describe('Mock Identity & Registry Mongoose Models', () => {
  describe('MockIdentity Schema Validation', () => {
    it('should validate a complete valid synthetic mock identity', async () => {
      const validIdentity = new MockIdentity({
        identityId: 'MOCK-001',
        fullName: 'Amit Kumar Sharma',
        dateOfBirth: '2002-05-15',
        address: {
          houseNumber: '101',
          street: 'Demo Colony',
          city: 'Kurukshetra',
          state: 'Haryana',
          postalCode: '136118',
        },
      });

      await expect(validIdentity.validate()).resolves.toBeUndefined();
      expect(validIdentity.isSynthetic).toBe(true);
      expect(validIdentity.identityId).toBe('MOCK-001');
    });

    it('should reject invalid dateOfBirth format', async () => {
      const invalidIdentity = new MockIdentity({
        identityId: 'MOCK-002',
        fullName: 'Sunita Patel',
        dateOfBirth: '15/05/2002', // Invalid format
        address: {
          city: 'Ahmedabad',
          state: 'Gujarat',
          postalCode: '380001',
        },
      });

      await expect(invalidIdentity.validate()).rejects.toThrow();
    });

    it('should reject missing required identityId and fullName', async () => {
      const incompleteIdentity = new MockIdentity({
        dateOfBirth: '1995-10-10',
      });

      await expect(incompleteIdentity.validate()).rejects.toThrow();
    });
  });

  describe('PanRegistry Schema Validation', () => {
    it('should validate a valid synthetic PAN record and auto-uppercase', async () => {
      const validPan = new PanRegistry({
        panNumber: 'abcde1234f', // lowercase will be uppercased
        identityId: 'MOCK-001',
        fullName: 'Amit Kumar Sharma',
        dateOfBirth: '2002-05-15',
      });

      await expect(validPan.validate()).resolves.toBeUndefined();
      expect(validPan.panNumber).toBe('ABCDE1234F');
      expect(validPan.isSynthetic).toBe(true);
    });

    it('should reject invalid PAN format', async () => {
      const invalidFormats = ['ABC1234', '12345ABCDE', 'ABCDE12345', 'ABCDE12345F', 'AAAAA123'];

      for (const format of invalidFormats) {
        const pan = new PanRegistry({
          panNumber: format,
          identityId: 'MOCK-001',
          fullName: 'Test User',
          dateOfBirth: '1990-01-01',
        });
        await expect(pan.validate()).rejects.toThrow();
      }
    });

    it('should reject missing identityId in PAN record', async () => {
      const pan = new PanRegistry({
        panNumber: 'ABCDE1234F',
        fullName: 'Test User',
        dateOfBirth: '1990-01-01',
      });

      await expect(pan.validate()).rejects.toThrow();
    });
  });

  describe('AadhaarRegistry Schema Validation', () => {
    it('should validate a valid synthetic 12-digit Aadhaar record', async () => {
      const validAadhaar = new AadhaarRegistry({
        aadhaarNumber: '000000000001',
        identityId: 'MOCK-001',
        fullName: 'Amit Kumar Sharma',
        dateOfBirth: '2002-05-15',
        address: {
          houseNumber: '101',
          street: 'Demo Colony',
          city: 'Kurukshetra',
          state: 'Haryana',
          postalCode: '136118',
        },
      });

      await expect(validAadhaar.validate()).resolves.toBeUndefined();
      expect(validAadhaar.aadhaarNumber).toBe('000000000001');
      expect(validAadhaar.isSynthetic).toBe(true);
    });

    it('should reject non-12-digit Aadhaar formats', async () => {
      const invalidFormats = ['12345', '12345678901', '1234567890123', '1234ABCD9012'];

      for (const format of invalidFormats) {
        const aadhaar = new AadhaarRegistry({
          aadhaarNumber: format,
          identityId: 'MOCK-001',
          fullName: 'Test User',
          dateOfBirth: '1990-01-01',
          address: {
            city: 'Delhi',
            state: 'Delhi',
            postalCode: '110001',
          },
        });
        await expect(aadhaar.validate()).rejects.toThrow();
      }
    });

    it('should reject missing address in Aadhaar record', async () => {
      const aadhaar = new AadhaarRegistry({
        aadhaarNumber: '000000000001',
        identityId: 'MOCK-001',
        fullName: 'Amit Kumar Sharma',
        dateOfBirth: '2002-05-15',
      });

      await expect(aadhaar.validate()).rejects.toThrow();
    });
  });
});
