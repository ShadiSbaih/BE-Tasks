import { BaseRepository } from "./BaseRepository";
import { Course } from "../models/Course";
import { courses } from "../data/courses";

export class CourseRepository extends BaseRepository<Course> {
  constructor() {
    super(courses);
  }
}
