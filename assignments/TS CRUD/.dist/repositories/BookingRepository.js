"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookingRepository = void 0;
const BaseRepository_1 = require("./BaseRepository");
const bookings_1 = require("../data/bookings");
class BookingRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super(bookings_1.bookings);
    }
}
exports.BookingRepository = BookingRepository;
