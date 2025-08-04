"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const UserRepository_1 = require("./repositories/UserRepository");
const CourseRepository_1 = require("./repositories/CourseRepository");
const BookingRepository_1 = require("./repositories/BookingRepository");
async function test() {
    const userRepo = new UserRepository_1.UserRepository();
    const courseRepo = new CourseRepository_1.CourseRepository();
    const bookingRepo = new BookingRepository_1.BookingRepository();
    console.log("📦 All Users:", await userRepo.getAll());
    console.log("📦 Get User by ID:", await userRepo.getById("1"));
    console.log("📦 Create User:", await userRepo.create({ id: "3", name: "Charlie", email: "charlie@example.com" }));
    console.log("📦 Update User:", await userRepo.update("1", { name: "Alicia" }));
    console.log("📦 Delete User:", await userRepo.delete("2"));
    console.log("📦 Filter Users by name:", await userRepo.findBy({ name: "Charlie" }));
    console.log("📘 All Courses:", await courseRepo.getAll());
    console.log("📅 All Bookings:", await bookingRepo.getAll());
}
test();
