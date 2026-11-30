const path = require('path');
const fs = require('fs');

describe('Synthetic Identity Fixtures and Seed Integrity', () => {
  const fixturePath = path.join(__dirname, '..', 'fixtures', 'mockIdentities.json');
  let fixtures;

  beforeAll(() => {
    expect(fs.existsSync(fixturePath)).toBe(true);
    const raw = fs.readFileSync(fixturePath, 'utf-8');
    fixtures = JSON.parse(raw);
  });

  it('should contain at least 50 synthetic linked records', () => {
    expect(Array.isArray(fixtures)).toBe(true);
    expect(fixtures.length).toBeGreaterThanOrEqual(50);
  });

  it('each fixture must be fully linked with matching identityId, name, DOB, and address', () => {
    fixtures.forEach((f, idx) => {
      // Basic existence
      expect(f.identityId).toBeDefined();
      expect(f.fullName).toBeDefined();
      expect(f.dateOfBirth).toBeDefined();
      expect(f.panNumber).toBeDefined();
      expect(f.aadhaarNumber).toBeDefined();
      expect(f.address).toBeDefined();
      expect(f.isSynthetic).toBe(true);

      // Format validations
      expect(f.identityId).toMatch(/^MOCK-\d{3}$/);
      expect(f.dateOfBirth).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(f.panNumber).toMatch(/^[A-Z]{5}[0-9]{4}[A-Z]$/);
      expect(f.aadhaarNumber).toMatch(/^\d{12}$/);

      // Address fields
      expect(f.address.city).toBeTruthy();
      expect(f.address.state).toBeTruthy();
      expect(f.address.postalCode).toBeTruthy();
    });
  });

  it('all identityIds, panNumbers, and aadhaarNumbers must be unique across the 50 records', () => {
    const identityIds = new Set(fixtures.map((f) => f.identityId));
    const panNumbers = new Set(fixtures.map((f) => f.panNumber));
    const aadhaarNumbers = new Set(fixtures.map((f) => f.aadhaarNumber));

    expect(identityIds.size).toBe(fixtures.length);
    expect(panNumbers.size).toBe(fixtures.length);
    expect(aadhaarNumbers.size).toBe(fixtures.length);
  });

  it('fixtures must reflect diverse name formats (with middle initials, varying lengths)', () => {
    const hasInitials = fixtures.some((f) => /\s[A-Z]\.\s/.test(f.fullName));
    const hasShortNames = fixtures.some((f) => f.fullName.split(' ').length === 2);
    const hasLongNames = fixtures.some((f) => f.fullName.split(' ').length >= 3);

    expect(hasInitials).toBe(true);
    expect(hasShortNames).toBe(true);
    expect(hasLongNames).toBe(true);
  });
});
