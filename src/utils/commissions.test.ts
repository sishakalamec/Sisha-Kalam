import test from 'node:test';
import assert from 'node:assert/strict';
import { COMMISSIONS } from '../data/commissions';
import {
  filterCommissions,
  findCommissionBySlug,
  getAdjacentCommissions,
  getFeaturedCommissions,
  getSyncedArchiveIndex,
  validateInquiryForm,
  formatInquiryReference,
} from './commissions';

test('single data file generates exactly seven unique case studies', () => {
  assert.equal(COMMISSIONS.length, 7);
  const slugs = new Set(COMMISSIONS.map((c) => c.slug));
  const codes = new Set(COMMISSIONS.map((c) => c.code));
  assert.equal(slugs.size, 7);
  assert.equal(codes.size, 7);
});

test('filterCommissions filters accurately by typology and returns all when All is selected', () => {
  assert.equal(filterCommissions(COMMISSIONS, 'All').length, 7);
  const residential = filterCommissions(COMMISSIONS, 'Residential');
  assert.equal(residential.length, 3);
  assert.ok(residential.every((item) => item.typology === 'Residential'));

  const heritage = filterCommissions(COMMISSIONS, 'Heritage & Retrofit');
  assert.equal(heritage.length, 1);
  assert.equal(heritage[0].code, 'SK-03');
});

test('findCommissionBySlug locates existing case studies and returns undefined otherwise', () => {
  const found = findCommissionBySlug(COMMISSIONS, 'suryabinayak-terrace-residence');
  assert.ok(found);
  assert.equal(found.code, 'SK-01');
  assert.equal(findCommissionBySlug(COMMISSIONS, 'non-existent-slug'), undefined);
});

test('getAdjacentCommissions wraps circularly at boundaries', () => {
  const firstNeighbors = getAdjacentCommissions(COMMISSIONS, COMMISSIONS[0].slug);
  assert.equal(firstNeighbors.previous?.slug, COMMISSIONS[6].slug);
  assert.equal(firstNeighbors.next?.slug, COMMISSIONS[1].slug);

  const lastNeighbors = getAdjacentCommissions(COMMISSIONS, COMMISSIONS[6].slug);
  assert.equal(lastNeighbors.previous?.slug, COMMISSIONS[5].slug);
  assert.equal(lastNeighbors.next?.slug, COMMISSIONS[0].slug);
});

test('getFeaturedCommissions returns ordered editorial leads', () => {
  const featured = getFeaturedCommissions(COMMISSIONS);
  assert.equal(featured.length, 3);
  assert.deepEqual(
    featured.map((item) => item.featuredRank),
    [1, 2, 3],
  );
});

test('getSyncedArchiveIndex clamps progress safely across slide count', () => {
  assert.equal(getSyncedArchiveIndex(-0.2, 6), 0);
  assert.equal(getSyncedArchiveIndex(0, 6), 0);
  assert.equal(getSyncedArchiveIndex(0.5, 6), 3);
  assert.equal(getSyncedArchiveIndex(0.99, 6), 5);
  assert.equal(getSyncedArchiveIndex(1.5, 6), 5);
  assert.equal(getSyncedArchiveIndex(Number.NaN, 6), 0);
});

test('validateInquiryForm rejects empty/invalid entries and accepts valid Nepal inquiries', () => {
  const invalidErrors = validateInquiryForm({
    fullName: 'A',
    contact: 'abc',
    service: '',
    location: 'Bhaktapur',
    message: 'Too short',
  });
  assert.ok(invalidErrors.fullName);
  assert.ok(invalidErrors.contact);
  assert.ok(invalidErrors.service);
  assert.ok(invalidErrors.message);

  const validPhoneErrors = validateInquiryForm({
    fullName: 'Sujan Shrestha',
    contact: '+977-9851203897',
    service: 'Structural Analysis & Design',
    location: 'Suryabinayak, Bhaktapur',
    message: 'We need full structural design and municipal drawings for a 3-story house.',
  });
  assert.deepEqual(validPhoneErrors, {});

  const validEmailErrors = validateInquiryForm({
    fullName: 'Maya Tamang',
    contact: 'maya.tamang@example.com',
    service: 'House Design & Construction',
    location: 'Pokhara',
    message: 'Planning a hillside residence overlooking Phewa Lake next autumn.',
  });
  assert.deepEqual(validEmailErrors, {});
});

test('formatInquiryReference creates a clean dated SK reference code', () => {
  const ref = formatInquiryReference(new Date(2026, 11, 25, 10, 5, 9));
  assert.equal(ref, 'SK-20261225-0509');
});
