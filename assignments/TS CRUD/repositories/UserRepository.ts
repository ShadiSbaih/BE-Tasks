import { BaseRepository } from "./BaseRepository";
import { User } from "../models/User";
import { users } from "../data/users";

export class UserRepository extends BaseRepository<User> {
  constructor() {
    super(users);
  }
}
