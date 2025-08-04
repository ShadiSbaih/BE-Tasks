"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRepository = void 0;
const BaseRepository_1 = require("./BaseRepository");
const users_1 = require("../data/users");
class UserRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super(users_1.users);
    }
}
exports.UserRepository = UserRepository;
