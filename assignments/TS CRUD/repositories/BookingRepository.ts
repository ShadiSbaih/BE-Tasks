import { BaseRepository } from "./BaseRepository";
import { Booking } from "../models/Booking";
import { bookings } from "../data/bookings";

export class BookingRepository extends BaseRepository<Booking> {
  constructor() {
    super(bookings);
  }
}
