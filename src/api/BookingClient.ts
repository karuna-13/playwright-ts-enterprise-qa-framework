import { APIRequestContext, APIResponse } from '@playwright/test';

export interface BookingPayload {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: {
    checkin: string;
    checkout: string;
  };
  additionalneeds?: string;
}

export class BookingClient {
  private readonly request: APIRequestContext;
  private readonly baseUrl: string;

  constructor(request: APIRequestContext, baseUrl = process.env.API_BASE_URL || 'https://restful-booker.herokuapp.com') {
    this.request = request;
    this.baseUrl = baseUrl;
  }

  async authenticate(username = 'admin', password = 'password123'): Promise<string> {
    const response = await this.request.post(`${this.baseUrl}/auth`, {
      data: { username, password },
    });
    const body = await response.json();
    return body.token;
  }

  async createBooking(payload: BookingPayload): Promise<APIResponse> {
    return this.request.post(`${this.baseUrl}/booking`, {
      data: payload,
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    });
  }

  async getBooking(bookingId: number): Promise<APIResponse> {
    return this.request.get(`${this.baseUrl}/booking/${bookingId}`, {
      headers: { Accept: 'application/json' },
    });
  }

  async updateBooking(bookingId: number, payload: BookingPayload, token: string): Promise<APIResponse> {
    return this.request.put(`${this.baseUrl}/booking/${bookingId}`, {
      data: payload,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Cookie: `token=${token}`,
      },
    });
  }

  async deleteBooking(bookingId: number, token: string): Promise<APIResponse> {
    return this.request.delete(`${this.baseUrl}/booking/${bookingId}`, {
      headers: { Cookie: `token=${token}` },
    });
  }
}
