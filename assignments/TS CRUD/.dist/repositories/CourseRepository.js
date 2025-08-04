"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CourseRepository = void 0;
const BaseRepository_1 = require("./BaseRepository");
const courses_1 = require("../data/courses");
class CourseRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super(courses_1.courses);
    }
}
exports.CourseRepository = CourseRepository;
