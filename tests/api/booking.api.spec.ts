import { test, expect } from '../../src/fixtures/testFixtures';
import { BookingPayload } from '../../src/api/BookingClient';

test.describe('REST API Contract & Lifecycle Verification', () => {
  const initialBooking: BookingPayload = {
    firstname: 'Karuna',
    lastname: 'Lingham',
    totalprice: 250,
    depositpaid: true,
    bookingdates: {
      checkin: '2026-12-15',
      checkout: '2026-12-20',
    },
    additionalneeds: 'Late checkout',
  };

  test('P1: Full CRUD lifecycle with token auth and schema validation @smoke @regression', async ({
    bookingClient,
  }) => {
    // 1. Create resource
    const createRes = await bookingClient.createBooking(initialBooking);
    expect(createRes.status()).toBe(200);
    const createdBody = await createRes.json();
    expect(createdBody.bookingid).toEqual(expect.any(Number));
    expect(createdBody.booking).toMatchObject(initialBooking);

    const bookingId: number = createdBody.bookingid;

    // 2. Read & verify persistence
    const getRes = await bookingClient.getBooking(bookingId);
    expect(getRes.status()).toBe(200);
    expect(await getRes.json()).toMatchObject(initialBooking);

    // 3. Authenticate & update
    const token = await bookingClient.authenticate();
    expect(token).toBeTruthy();

    const updatedPayload: BookingPayload = {
      ...initialBooking,
      totalprice: 300,
      additionalneeds: 'Airport transfer',
    };
    const updateRes = await bookingClient.updateBooking(bookingId, updatedPayload, token);
    expect(updateRes.status()).toBe(200);
    expect(await updateRes.json()).toMatchObject(updatedPayload);

    // 4. Teardown & verify 404
    const deleteRes = await bookingClient.deleteBooking(bookingId, token);
    expect(deleteRes.status()).toBe(201);

    const verifyDeletedRes = await bookingClient.getBooking(bookingId);
    expect(verifyDeletedRes.status()).toBe(404);
  });

  test('Negative: Unauthenticated update is rejected with 403 Forbidden @regression', async ({
    bookingClient,
  }) => {
    const createRes = await bookingClient.createBooking(initialBooking);
    const { bookingid } = await createRes.json();

    const unauthUpdateRes = await bookingClient.updateBooking(
      bookingid,
      initialBooking,
      'invalid-token-123'
    );
    expect(unauthUpdateRes.status()).toBe(403);
  });
});
